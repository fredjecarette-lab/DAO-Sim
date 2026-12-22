// "Her dream", part E: Yan Ming, Mei Ying, Shu Yao, Shen Yi and Qing Mo (sect women). Contract: ./types.ts.
import type { Dream } from "./types";

export const DREAMS_E: Record<string, Dream> = {
  // ------------------------------------------------------------------ Yan Ming (forge-mistress, "Sovereign")
  yanming: {
    title: "A Bell for Furnace Town",
    goal: "To bring Furnace Town's cold forges back to life after the eruption and cast the town the bell her father promised it, with her own apprentices at the bellows.",
    opening:
      "*The bell over Cloudpeak has rung the dawn for a month when you find Yan Ming on the forge step, turning a lump of black glass in her fingers: Emberthroat's, from the night she walked out of the fire.* “Furnace Town wrote. Well, the headman's grandson wrote. The headman signs with a thumb, like me.” *She hands you the letter: half the forges cold since the eruption, the fields grey with ash, the young ones drifting off to the warlords' smithies.* “My father's last commission was a bell for that town. I gave it to you instead.” *She doesn't sound sorry.* “Now I want to give them theirs. Light their forges, put ploughs in their hands before swords, and cast a bell big enough that the war-god hears it wherever Heaven's hidden him.” *She bumps your shoulder with hers.* “It'll take weeks. I'll need your stones, your hands and your patience, Sovereign, in that order of usefulness.”",
    steps: [
      {
        title: "Ploughs Before Swords",
        ask: "Their fields are under ash. Bring spirit iron or jade ore: the first thing I forge for Furnace Town is ploughshares.",
        need: { kind: "materials", category: "Ore" },
        scene:
          "*You haul the ore into the forge and she's already down to her undershirt, three anvils glowing.* “Ploughs,” she announces, “are swords that went to a good school.” *She shows you the trick of it: the blade curved to turn earth instead of meat, the edge left a little soft so a farmer can mend it with a river stone.* “A sword you sharpen so somebody dies. A plough you sharpen so somebody eats. Same arm. Better reason.” *By midnight forty ploughshares are cooling in rows like sleeping dogs, and she makes you stamp each one with a little bell, because a smith signs her work.* *Your stamping is crooked. She sets every crooked one aside for the headman's own field.* “So he knows the Sovereign of Cloudpeak can't hold a punch straight,” *she says, delighted, and then, softer, thumbing soot off your jaw:* “Dad would've liked you. Hated your grip. Liked you.” *She loads the cart herself before dawn, singing a Furnace Town work song entirely off key, and makes you sing the chorus.*",
      },
      {
        title: "Six Pairs of Soft Hands",
        ask: "Six Furnace Town youngsters are coming up to learn. Raise the forge so there's an anvil and a fire for each.",
        need: { kind: "building", id: "artifact_forge" },
        scene:
          "*They arrive at the Mountain Gate in borrowed sandals, the eldest fifteen, the youngest pretending to be twelve.* *Yan Ming thumbs their palms one by one, the way she once graded yours.* “Soft. Burned. Oh, this one's held a hammer.” *With the forge raised and the new anvils set there's a fire for each of them, and she makes them say their names to the coals before they touch anything.* “The fire's the oldest smith in here. Be polite to it.” *That night you find her on the quench trough, watching the six sleep in a heap by the banked forge like puppies.* “The warlords' smithies taught them one thing: make a sword, get fed.” *She rubs her face and smears soot from brow to chin.* “I'm going to teach them hinges and cookpots and bells, and let them find out they still eat.” *She leans into you.* “Is it daft? Thirty-six, and I've just adopted six children with a hammer.” *You point out that the smallest already stands exactly like her, hip cocked, chin up. She looks, and laughs so loud the whole heap wakes and glares at her.*",
      },
      {
        title: "A Pit in the Ash",
        ask: "A bell that size wants a casting pit in Furnace Town and bronze by the cartload. That's stones, Sovereign. Lots.",
        need: { kind: "stones" },
        scene:
          "*Furnace Town is grey to the knee with old ash, and half its chimneys are cold.* *Yan Ming walks the main street with you a step behind, and doors open as she passes: an old smith with one eye, a widow with a basket of eggs, the headman leaning on his grandson.* *She chooses the square for the pit, right where her father's forge once stood, and pays every digger in silver before a spade goes in, which nobody in the Wastes has ever seen a smith do.* *The tin merchant from the river road tries to sell her tin cut with lead. She bites the ingot, spits, and smiles at him in a way that makes him remember a cheaper price.* *By dusk the pit is dug and the mould's core is rising inside it, clay over straw over a frame you held steady all afternoon.* *She draws the bell's lip in the wet clay with one finger, then hands you the stick.* “Write something. Inside the rim, where only the bell knows.” *You write. She reads it upside down, goes red under the soot, and says nothing at all, which for Yan Ming is a speech.*",
      },
      {
        title: "Holding the Mountain's Breath",
        ask: "The bronze has to be poured in Emberthroat's warm vent, and someone must hold the mountain still. Grow stronger for it.",
        need: { kind: "realm" },
        scene:
          "*Your realm settles, and the next night you climb Emberthroat together with the crucible slung between two poles and the six apprentices trailing behind with buckets.* *The vent breathes. It remembers her.* *You stand at the lip and press your new strength down into the mountain, slow and heavy, until the heat stops pulsing and simply waits.* *Yan Ming's hands are steady on the crucible. Her voice isn't.* “Last time I was up here, this mountain wanted me in a halberd.” *She doesn't look at the fire. She looks at you.* “{name}. Don't let go.” *You don't.* *The bronze runs down the channel in a river of gold and fills the mould with a long, satisfied hiss, and she counts under her breath the way her father taught her, all the way to nine hundred.* *Then she sits down hard on the warm rock, starts laughing, and can't stop.* “It took. It took! And nobody died.” *The smallest apprentice asks if somebody was supposed to. She ruffles his hair with a sooty glove.* “Not any more, little one.”",
      },
      {
        title: "Seven Days of Cooling",
        ask: "A bell cools seven days and nobody may hurry it. Stay with me at the pit, and don't let me dig it up early.",
        need: { kind: "time" },
        scene:
          "*You pitch a tent beside the pit in Furnace Town's square, and the whole town takes it as an invitation.* *The widow brings eggs. The one-eyed smith brings a jar of ale older than the headman. The apprentices bring their bedrolls and a great deal of noise.* *On the third day Yan Ming is found at midnight with a shovel. You take it off her. She calls you a tyrant and sulks inside your cloak until dawn.* *On the fifth day she tells you about the eleven bells, all of them, the dates and the cracks, though you've heard it before.* “Every one of those I poured alone.” *On the seventh morning the town gathers round as she breaks the mould with a mallet, one careful tap at a time, and the clay falls away from bronze that shines like the inside of a sunrise.* *She runs her palm down its whole side, then down again, slower.* *No crack. Not a hair.* *She lets out a breath she's been holding since her father died.* “Don't ring it,” *she says, as the headman reaches for the hammer.* “Not yet. Tomorrow. With everyone.” *Then she turns and hides her face in your shoulder, and the square very kindly pretends not to notice.*",
      },
    ],
    celebration: {
      title: "The Bell of Furnace Town",
      scene:
        "*They hang it at noon from a frame of black Wastes oak in the square where her father's forge once stood, and the whole of Furnace Town is there.* *Families who drifted off to the warlords' smithies have walked back in the night with their bundles on their backs; the headman has been carried down in a chair and refuses to stay in it.* *Forty farmers stand at the front with their new ploughshares over their shoulders like a guard of honour, and every one of the crooked stamps is in the headman's field.* *The six apprentices haul the rope, red-faced and sweating and shoving each other for the front, and Yan Ming stands under the bell in a clean apron she has already got soot on.* *She reads the rim aloud first, the outside, where everyone can see: her father's name, and the town's, and the year the mountain did not take her.* *The inside she doesn't read. She glances at you, and that's enough.* “He promised you a bell,” *she tells the square, in a voice big enough for a war.* “He died before he could make it. His daughter's late. Sorry. She was busy not dying.” *The town laughs, and some of them cry, and she puts your hand on the hammer with hers.* *You strike it together.* *The note goes out over the ash fields, over the cold chimneys that are already smoking again, all the way to Emberthroat, which rumbles once, sulkily, and goes back to sleep.* *It rings on and on, and doesn't crack.* *When the hum finally fades Yan Ming throws both arms around your neck in front of everyone and kisses you hard enough to leave soot on your teeth.* “Two bells,” *she says against your mouth.* “One for my home. One for his. I'm the best smith in the world, Sovereign, and I'm never letting you forget it.”",
      glyph: "鐘",
      boon: "gather",
      boonLabel: "Furnace Town's honest tools",
      painting:
        "In Furnace Town's ash-grey square, Yan Ming, laughing with soot on her cheeks, strikes a great new bronze bell with the Sovereign's hand under hers, while six young apprentices haul the rope and farmers with ploughshares on their shoulders cheer beneath a smoking volcano.",
    },
    beats: [
      {
        stage: 0,
        title: "Charcoal on the Wall",
        scene:
          "*You come back to your chamber to find a bell drawn on the wall in charcoal, full size, from floor to ceiling.* *Yan Ming is standing on your bed to reach the top of it, barefoot, tongue between her teeth.* “Don't fuss. It washes off. Probably.” *She squints at the curve.* “Does the lip look fat to you? Be honest.”",
        options: [
          {
            tone: "noble",
            label: "Leave it up. Let it watch us sleep.",
            prompt: "Leave it there until the real one hangs in Furnace Town. I'd like it to watch us sleep.",
            reply:
              "*She looks down at you from the bed, hands black to the wrist.* “You want a charcoal bell on your wall for weeks.” *She hops down and kisses you, leaving two perfect thumbprints on your cheeks.* “Fine. But if the servants complain, I'm telling them it's art.”",
            thought: "He gave my bell a wall in his room. My father kept his drawings in a drawer.",
          },
          {
            tone: "charm",
            label: "The lip's perfect. So's the view.",
            prompt: "The lip's perfect. I can't speak for the bell; I'm looking at the smith on my bed.",
            reply:
              "*She points the charcoal at you like a hammer.* “Flirt later. Judge now.” *But she turns, very slowly, so you get the full view of the drawing and her standing in front of it.* “...All right. Judge both. Take your time.”",
            thought: "He never looks at the work when I'm in front of it. Terrible critic. Wonderful man.",
          },
          {
            tone: "villain",
            label: "Make it bigger. Make the war-god hear it.",
            prompt: "Make it bigger. If the war-god's going to hear it, he should hear it in his sleep.",
            reply:
              "*Her grin goes wicked.* “Oh, I like that.” *She stretches up and adds a whole hand's width to the lip, then another.* “Every night, wherever Heaven's hidden him, a big bronze reminder that he got the halberd and I got the life.” *She hums.* “Petty. Glorious. Done.”",
            thought: "He makes me feel like spite is a sort of prayer. With him it might be.",
          },
        ],
      },
      {
        stage: 1,
        title: "Told to Rest",
        scene:
          "*Past the third bell the forge is still roaring. Yan Ming is on her sixtieth ploughshare and her hands are shaking.* *When you take the hammer out of her grip she rounds on you, sweat in her eyes.* “Don't. Don't you tell me to rest, Sovereign. Every hour I sleep, somebody in Furnace Town eats less.”",
        options: [
          {
            tone: "noble",
            label: "Then let me take the hammer for an hour.",
            prompt: "Then I won't tell you to rest. I'll take the hammer for an hour and you can shout at my grip.",
            reply:
              "*She stares at you, then at the hammer, then sits down on the anvil step all at once.* “Your grip's a crime.” *She watches you strike, wincing.* “Elbow in. In! Gods.” *Ten minutes later she's asleep against the bellows, still muttering corrections.*",
            thought: "He didn't tell me to stop. He just picked up the work. That's how my father used to do it.",
          },
          {
            tone: "intimate",
            label: "Hold her until the shaking stops.",
            prompt: "I won't tell you anything. Come here. Just until your hands stop shaking.",
            reply:
              "*She resists for exactly one breath, then folds into your arms with her sooty face against your neck.* “They're not shaking. It's the heat.” *They are shaking. You wait. Eventually they stop.* “...Five minutes,” *she mumbles.* “Then I'm going back.” *She does not go back.*",
            thought: "Being told to rest makes me furious. Being held until I do is apparently a different thing.",
          },
          {
            tone: "villain",
            label: "Bet her she can't finish before dawn.",
            prompt: "Rest is for weaklings. I'll bet you a cask of amber ale you can't finish all hundred before dawn.",
            reply:
              "*Her eyes narrow.* “Done.” *Then she looks at the pile, at her hands, at your face.* “...You sneaky bastard. You want me to lose so I'll sleep.” *She shoves the hammer back at you.* “Fine. Winner pours. Loser sleeps first. You're pouring.”",
            thought: "He out-schemed me with my own stubbornness. Half the Ashen Wastes has tried that and broken their teeth. I'm proud of him, the snake.",
          },
        ],
      },
      {
        stage: 2,
        title: "The Smallest Apprentice",
        scene:
          "*All morning a small boy with a smudged nose has followed you around Cloudpeak at a careful distance, copying your walk.* *Yan Ming is watching from the forge door with her arms folded and her whole face trying not to laugh.* “He's decided you're his second master. I've told him you can't hold a punch. He doesn't believe me.”",
        options: [
          {
            tone: "noble",
            label: "Teach him the one thing you do well.",
            prompt: "Then I'd better teach him the one thing I can do. Come here, little one. Let's see your footwork.",
            reply:
              "*The boy scrambles over so fast he trips. You show him how to stand, how to breathe.* *Yan Ming watches the two of you, and the laugh goes out of her face, and something softer comes in.* “Look at that,” *she says quietly.* “I've got two of you now.”",
            thought: "He knelt down to the boy's height without thinking. Some men have to think about that.",
          },
          {
            tone: "charm",
            label: "He has good taste in masters.",
            prompt: "He's clearly a child of excellent judgement. He picked the two finest people on the mountain.",
            reply:
              "*She snorts so hard she has to grab the doorframe.* “Finest! He picked a woman who yells and a man who can't stamp straight.” *The boy, overhearing, puffs up and announces that his masters are the best in the world. She goes pink.* “...Well. He's not wrong.”",
            thought: "I've never been anybody's best in the world. Now I'm two people's. In one week.",
          },
          {
            tone: "intimate",
            label: "Is this what it would look like? Ours?",
            prompt: "Is this what it would look like, do you think? A little one of ours, following us both about?",
            reply:
              "*Her hammer stops at the top of its swing, and she goes very red under the soot.* “Don't say things like that in the forge doorway, Sovereign.” *She sets the hammer down on the anvil, carefully, as if it might tell.* *Very quietly:* “...Louder than him. Definitely louder. And a better grip than yours.”",
            thought: "He said it so easily. I've been thinking it for a month and couldn't get it past my teeth.",
          },
        ],
      },
      {
        stage: 2,
        wed: true,
        title: "Soot in the Bathwater",
        scene:
          "*The bathhouse is steaming when you come in, and Yan Ming is already in the water up to her collarbones, the tub black around her.* “Don't look at the colour. That's honest work, that is.” *She hooks a wet finger at you.* “Get in. Wives are entitled to a back-scrub. I checked. It's in the vows somewhere.”",
        options: [
          {
            tone: "intimate",
            label: "Get in, and take your time with her back.",
            prompt: "I don't remember that vow. I'll honour it anyway, slowly, and start at your shoulders.",
            reply:
              "*She sighs, long and shameless, as your hands work the knots out of a day at the anvil.* “Slowly. Yes. You're learning.” *She leans back against your chest and pulls your arms round her waist.* “Forget my back,” *she murmurs, turning her head to find your mouth.* “The water's going cold, and I'm not.”",
            thought: "My husband scrubs soot off me like he's polishing something precious. Gods help me, I'm spoiled.",
          },
          {
            tone: "charm",
            label: "That vow said ‘no soot in the marriage bed’.",
            prompt: "I distinctly remember the vow said no soot in the marriage bed. Scrub first. Then we'll negotiate.",
            reply:
              "*She bursts out laughing and splashes you, robe and all.* “Liar! You've slept in soot every night since the wedding and complained once.” *She stands up out of the water, gleaming and entirely unbothered.* “Well? Negotiate.”",
            thought: "He lies so badly when he wants something. It's the best thing about him. Second best.",
          },
          {
            tone: "noble",
            label: "Wash her hands first. They've earned it.",
            prompt: "Give me your hands first. They've done enough today for a hundred families.",
            reply:
              "*She holds them out, wary, as though you might find something wrong with them.* *You wash each finger, each burn, each old callus, and she goes very quiet.* “Nobody does that.” *Her voice is thick.* “I've been at the bellows since I was a girl... my hands are just my hands.” *She pulls you into the water by your collar before she can cry about it.*",
            thought: "He washed my hands like they were the precious part of me. Maybe to him they are.",
          },
        ],
      },
      {
        stage: 3,
        title: "Somebody Laughing at Your Jokes",
        scene:
          "*At the casting pit in Furnace Town, Yan Ming comes back from the tin merchant to find {other} sitting beside you on the pit's edge, laughing at something you said.* *She drops the ingots with a clang that turns heads across the square.* “That joke's not funny, Sovereign. I've heard it four times. I laughed at it four times.” *She sits down on your other side, very close, and glares at the mould.*",
        options: [
          {
            tone: "charm",
            label: "Tell it a fifth time, just for her.",
            prompt: "Then let me tell it a fifth time, just for you, and you can laugh because you love me.",
            reply:
              "*She folds her arms.* “I won't.” *You tell it. Her mouth twitches. She bites her lip. She loses.* “...Oh, damn you.” *She leans her whole weight against your shoulder, still laughing.* “Fine. Five times. But that's mine now, that joke. Nobody else gets it.”",
            thought: "I was jealous of a joke. A bad joke. He gave it to me like a ring. Ridiculous. I'm keeping it.",
          },
          {
            tone: "intimate",
            label: "Take her sooty hand in front of everyone.",
            prompt: "Take her hand, soot and all, and lace your fingers through hers where the whole square can see.",
            reply:
              "*She looks down at your joined hands, black and clean together.* *The glare goes out of her like a quenched blade.* “Showing off,” *she mutters.* *But she doesn't let go for the rest of the afternoon, not even to drink her ale.*",
            thought: "One hand, in front of my whole town. That's all it took. I'm cheaper than I thought.",
          },
          {
            tone: "villain",
            label: "Jealous? I'd have thought you'd hammer me.",
            prompt: "Jealous, Ming? I'd have expected a hammer by now, not a sulk.",
            reply:
              "*She narrows her eyes.* “Hammer's for steel. Sulk's for husbands.” *Then she grins, slow and dangerous.* “Tonight you're going to stamp forty more bells, Sovereign, all of them straight, and I'm going to watch. Every crooked one, you start again.” *She pats your cheek.* “You'll be up till dawn. With me.”",
            thought: "He poked the coals to see if they'd flare. They flared. He looked pleased about it. Insufferable.",
          },
        ],
      },
      {
        stage: 4,
        title: "A Furnace Town Dance",
        scene:
          "*The night after the pour, Furnace Town throws a feast in the square around the cooling pit: roast goat, sour wine, and a fiddler who knows exactly one tune.* *Yan Ming drags you up before you can refuse.* “It's a smith's dance. Stamp, turn, stamp. Like hammering, but with feet.” *Within a minute you've trodden on hers twice and she's laughing too hard to stand.*",
        options: [
          {
            tone: "noble",
            label: "Ask the headman to teach you properly.",
            prompt: "Teach me properly, then. And let the headman show me how it's meant to go; I want to get it right for your town.",
            reply:
              "*The old headman is lifted out of his chair and shows you, wobbling, delighted, the whole square cheering him on.* *Yan Ming watches with her hands pressed to her mouth.* “He hasn't danced since my father's wake,” *she whispers.* “You got an old man up. You're a menace, Sovereign. A lovely menace.”",
            thought: "He asked the old man to teach him. Now the whole town will love him. I'll never get him back.",
          },
          {
            tone: "charm",
            label: "Stamp on her feet on purpose, rhythmically.",
            prompt: "Stamp on her toes deliberately, in perfect time, and call it an improvement on the form.",
            reply:
              "*She howls.* “That's not the dance!” *She stamps back on yours, harder.* *Within a verse the whole square has joined in, a hundred people stamping each other's toes to the fiddler's one tune.* “You've ruined a two-hundred-year-old tradition,” *she gasps.* “It's so much better.”",
            thought: "My town's dance has a new step now. Somebody will call it the Sovereign's Stamp. It'll be me.",
          },
          {
            tone: "intimate",
            label: "Slow it down. Dance to your own tune.",
            prompt: "Let the fiddler play his tune. We'll dance slower than he does, to whatever you hum.",
            reply:
              "*She falters, then steps in close, hand on your chest, and hums something low and tuneless and very old.* “My mother's song. She sang it at the bellows.” *You sway together at half the fiddler's speed while the town spins around you.* “Nobody's heard me hum that in thirty years,” *she says into your collar.* “Don't tell.”",
            thought: "Slow, in the middle of everyone, my mother's song. I didn't know I still had it.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "Two Bells at Dawn",
        scene:
          "*Back at Cloudpeak, the morning after, the dawn bell rings over the mountain and Yan Ming sits bolt upright in bed.* “Hear that?” *You hear Cloudpeak's bell. She shakes her head, eyes shining.* “No. Under it. Very faint.” *She swears she can hear Furnace Town's answering from a thousand li off.*",
        options: [
          {
            tone: "noble",
            label: "I hear it too.",
            prompt: "I hear it too. Faint, but it's there. Two bells, both yours.",
            reply:
              "*She wipes her hands on her apron, slowly, looking at you.* “You can't possibly.” *A pause.* “...You're lying for me.” *She kisses you, hard.* “It's the nicest lie anyone's ever told me. Don't stop.”",
            thought: "He'd swear he heard it if I asked. He did, without being asked. That's worse. That's better.",
          },
          {
            tone: "charm",
            label: "That's just your ears ringing from the hammer.",
            prompt: "Ming, that's your ears. You've been hitting things next to them for thirty years.",
            reply:
              "*She throws a pillow at you.* “Romance is dead.” *Then she flops back down on your chest, grinning at the ceiling.* “It's there. I don't care if it's in my ears. It's still my bell, ringing in my head. Even better. It's mine forever, then.”",
            thought: "He teased me and I turned it into something good. Thirty-six years old, finally learning how.",
          },
          {
            tone: "intimate",
            label: "Lie back. Listen to it with her.",
            prompt: "Lie back down. Let's listen until it stops, whatever it is.",
            reply:
              "*She settles against you, head on your chest, and the two of you lie still while the dawn bell hums itself out.* “Your heart's louder than both,” *she murmurs.* “Steady, though. Good temper.” *She falls back asleep in the middle of a sentence, which she never does after dawn.*",
            thought: "Two bells and a heartbeat. The only three sounds I've ever needed.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        title: "A Day Off, Allegedly",
        scene:
          "*You find the forge cold for the first time in a year and Yan Ming sitting outside it in the sun, doing nothing, looking deeply uncomfortable about it.* “I'm resting.” *She says it the way other people say ‘I'm on fire’.* “The apprentices can mind the coals. Furnace Town has its bell. I'm resting, Sovereign. Make me stay put.”",
        options: [
          {
            tone: "intimate",
            label: "Put your head in her lap and refuse to move.",
            prompt: "Then I'll lie down with my head in your lap, and you can't get up without disturbing me.",
            reply:
              "*She looks down at you, outraged.* “That's cheating.” *She doesn't move.* *After a while her fingers find your hair, and her shoulders come down at last.* “...This is resting, then,” *she says, surprised.* “Huh. It's not as bad as I thought.”",
            thought: "Being told to rest was always my pet hate. Being trapped by him, I could get used to.",
          },
          {
            tone: "charm",
            label: "Bring ale and a deck of cards.",
            prompt: "Resting needs proper equipment. I've brought amber ale and a deck of cards, and I intend to win.",
            reply:
              "*Her face lights up.* “Oh, that's resting? Why didn't anyone say?” *Four hands later she's taken every coin in your purse.* “I love resting,” *she says, stacking them.* “Let's rest every week.”",
            thought: "He taught me resting is just a different kind of winning. Clever man. Poor man.",
          },
          {
            tone: "noble",
            label: "Tell her what she built, out loud.",
            prompt: "Then rest, and let me tell you what you built this year, because you never stop long enough to hear it.",
            reply:
              "*You tell her: forty ploughs, six apprentices, a town's forges lit, a bell that didn't crack.* *She listens with her eyes shut, very still.* *When you finish she lets the forge tick and settle around you both.* “Say it again,” *she says finally.* “Slower. I want to remember it when I'm old and shouting at somebody.”",
            thought: "He listed it like a smith reading inventory. I didn't know I had that much to my name.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        title: "A Girl Named Bell",
        scene:
          "*The headman's grandson has written again, in big careful characters.* *Yan Ming reads it to you on the forge step and stops halfway, swallowing.* “A baby was born the morning it first rang. They've named her Zhong. Bell.” *She folds the letter very small.* “There's a person in the world named after something I made that isn't a weapon.”",
        options: [
          {
            tone: "noble",
            label: "Forge her a gift. Something that isn't a weapon.",
            prompt: "Then she should have a gift from the woman who made her name. Something small. Something that isn't a weapon.",
            reply:
              "*She's at the anvil before you finish the sentence.* *By dusk there's a tiny bronze bell on a silk cord, no bigger than a thumbnail, its note clear as a bird's.* “For her cradle,” *she says, and her voice cracks.* “So the first thing she hears from me is a song.”",
            thought: "A bell for a girl named Bell. My father would've cried. I did. Don't tell anyone.",
          },
          {
            tone: "charm",
            label: "Next one'll be named after you.",
            prompt: "Give it a year. The next baby in Furnace Town will be called Ming, and you'll be unbearable about it.",
            reply:
              "*She bursts out laughing.* “Poor child! Shouting from the cradle.” *But she looks pleased enough to burst.* “...I'd be unbearable. Absolutely. I'd send her a hammer on her first birthday.” *Pause.* “A small one. Mostly decorative.”",
            thought: "A baby named for me. He says it like it's obvious. Like I'm somebody who gets babies named after her.",
          },
          {
            tone: "intimate",
            label: "Hold her while she cries it out.",
            prompt: "Come here. You don't have to say anything clever. Just come here.",
            reply:
              "*She lets you pull her in, letter crushed in her fist, and cries the way she does everything: loudly and all at once and without apology.* “I spent three years dreaming about dying in a fire,” *she gets out.* “And now there's a baby called Bell.” *She laughs into your robe.* “I'm glad you asked me what I dreamt about.”",
            thought: "The dream used to be a halberd and my ashes. Now it's a baby and a bell. He did that.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        wed: true,
        title: "Two Little Bells",
        scene:
          "*She meets you at the bedroom door with her hands behind her back and soot on her nose.* “Close your eyes. And your mouth. You say stupid things when you're surprised.” *Something cool closes round your wrist: a cord with a tiny bronze bell, its twin already ringing at hers.* “So I can hear where you are in the dark,” *she says, and the grin turns slow.* “And you can hear where I am.”",
        options: [
          {
            tone: "intimate",
            label: "Find out how loud they ring together.",
            prompt: "Let's find out how loud they are together, then. Blow out the lamp.",
            reply:
              "*She blows out the lamp without a word and pulls you down by the collar.* *In the dark the two little bells ring and ring, sometimes in time and sometimes not at all, and her laugh runs under them low and warm as banked coals.* *At dawn she admits, smug and sleepy, that she tuned them to the same note on purpose.*",
            thought: "Two bells, one note. Twelve tries for my father's. Two tries for ours. I'm getting better.",
          },
          {
            tone: "charm",
            label: "I'll never sneak up on you again.",
            prompt: "Clever. Now I'll never sneak up on you in the forge again. That was my favourite pastime.",
            reply:
              "*She laughs.* “That's the point, you menace.” *She jingles hers at you.* “Now I'll hear you coming and have time to look busy.” *She steps in close, very close.* “Or time to stop looking busy. Depends on my mood.”",
            thought: "He thinks it's a leash. It's a bell. It rings when he's near me. That's all I wanted.",
          },
          {
            tone: "noble",
            label: "Wear it until it wears through.",
            prompt: "I'll wear it until the cord wears through, and then you can make me another.",
            reply:
              "*She takes your wrist, turns it so the little bell catches the lamplight, and looks at it for the time a forge takes to bank.* “It won't wear through. I made the cord out of the same wire I used for the big one.” *Softly:* “It'll last as long as Furnace Town's does. That's the idea.”",
            thought: "He promised to wear it. I made it so he'd have to keep the promise for a hundred years.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "Drew the bell again on the back of your report to the elders. Sorry. It's a good bell, though. Better than the report.",
        thought: "I've drawn it eleven times today. I've never been this excited about anything that wasn't going to kill me.",
      },
      {
        stage: 0,
        text: "The headman's grandson says the town doesn't believe I'm coming back. Tell me I'm coming back, Sovereign. Out loud. I'll be at the forge.",
        thought: "I know I'm going back. I just want to hear him say it in that voice.",
      },
      {
        stage: 1,
        text: "First cart of ploughs reached Furnace Town. The headman's using the crooked one. He says it's lucky. I told him it's yours. He says that's why.",
        thought: "My town has a lucky plough with his bad stamp on it. I couldn't be prouder if he'd forged it.",
      },
      {
        stage: 1,
        text: "The forge is too small for what's coming. Six of them want to learn, and I've told them yes before I asked you. Sorry. Not sorry.",
        thought: "He'll say yes. He always says yes to things that matter. I'm getting spoiled.",
      },
      {
        stage: 2,
        text: "The little one burned his thumb today and didn't cry until I told him I burned mine at his age. Then he cried. Then he went back to the anvil. He'll do.",
        thought: "I'm a teacher. Gods help them. Gods help me. It's the best thing I've ever been.",
      },
      {
        stage: 2,
        text: "Come down to Furnace Town when you can. I want to show you where my father's forge stood. I want you to stand on it.",
        thought: "I haven't been back to that patch of ground since the funeral. I can if he's there.",
      },
      {
        stage: 3,
        text: "Pit's dug. Mould's set. You wrote something on the inside of the rim and I can't stop thinking about it. That's cheating, Sovereign.",
        thought: "He wrote it where only the bell would know. Now the bell knows, and I know, and I'm not telling a soul.",
      },
      {
        stage: 3,
        text: "Emberthroat's warm again. I've been standing at the window looking at it. Get stronger, please. I don't want to go up there with anyone else.",
        thought: "I'm not frightened of the mountain. I'm frightened of being frightened in front of him. Same thing, probably.",
      },
      {
        stage: 4,
        text: "Day four. I have not dug it up. I would like a medal.",
        thought: "I nearly dug it up twice. He'll know. He always knows.",
      },
      {
        stage: 4,
        text: "If it's cracked, I'll still have you. I worked that out at three in the morning. Thought you should know.",
        thought: "First time in my life a cracked bell wouldn't break me. That's him. That's what he did.",
      },
      {
        stage: 5,
        text: "Furnace Town's forges are all lit. Every chimney. The grandson counted them for me. Sixty-one. Sixty-one, {name}.",
        thought: "Sixty-one fires, and every one of them burning for something other than war.",
      },
      {
        stage: 5,
        text: "Started on a new drawing. Not a bell. Not a weapon. Come and guess what it is. Bring ale. You'll need it.",
        thought: "It's a little house by the square in Furnace Town, with a forge out back and a room for him. He'll guess in one look.",
      },
    ],
  },

  // ------------------------------------------------------------------ Mei Ying (fox, "darling liar")
  meiying: {
    title: "The Theatre of Honest Lies",
    goal: "To open a fox-fire theatre at Cloudpeak where she tells true stories in illusion, to an audience who knows every trick is a trick and gasps anyway.",
    opening:
      "*A month after the lanterns over the Herb Terrace, you find Mei Ying on the moon-viewing terrace with a tiny play burning in her palm: a warren in flames, a fox running, a man at a gate who looks straight at her.* *She closes her hand on it.* “I'm bored, darling liar. Terrifyingly. I've nothing left to lie about.” *She stretches, one tail, one scar, entirely herself.* “Nine hundred years I fooled people so they'd look at the mask and never at me. I'd like to fool them once where they know they're being fooled, and gasp anyway. A theatre. Fox-fire for scenery, real players, true stories. The Script's leftovers. Mine.” *A sly glance.* “Yours, if you behave.” *Then the purr drops, and her voice goes plain.* “Don't laugh. I want to be applauded for something true. Just once. With you in the audience.”",
    steps: [
      {
        title: "An Audience of One",
        ask: "Sit in the dark and watch me rehearse, every night this week. I've never performed for someone who sees through it.",
        need: { kind: "time" },
        scene:
          "*The Inner Pavilion's hall is dark but for one candle, and you are its whole audience.* *Mei Ying tells the story of the first fox who learned a human face: the fox-fire forest blooming behind her, the moon swelling on cue, her voice doing three parts at once.* *You see every seam. You always do.* *On the fourth night she stops mid-scene and stamps her foot.* “You're not gasping.” *You tell her you're not gasping at the moon, because you can see how she hung it. You're watching her face when the fox first looks in the river, and that part is real.* *She stares at you across the dark hall.* “...That's the part I nearly cut.” *She sits on the edge of the stage, knees drawn up.* “I thought the trick was the point. The bigger the lie, the louder the gasp.” *A long, considering silence.* “But you can see through all of it and still lean forward.” *The next night the moon is smaller, and the river scene is twice as long, and when the fox sees itself you hear her voice crack on purpose, and you lean forward, and she sees you do it.*",
      },
      {
        title: "A Curtain That Drinks the Light",
        ask: "Fox-fire wants a curtain that drinks light. Bring beast silk or hides from the hunting grounds, the darker the better.",
        need: { kind: "materials", category: "Monster" },
        scene:
          "*She spreads the dark silk across the floor of her pavilion and kneels over it, threading fox-fire through the weave stitch by stitch, until the cloth holds a night sky that moves.* “Do you know where I first saw a stage, little villain?” *She doesn't look up.* “Under one. A mortal opera troupe came through the valley below the warren when I was a kit. I hid beneath the boards for three nights and watched their feet through the cracks and fell in love.” *A violet star kindles under her needle.* “They painted their faces so the back row could tell the hero from the villain. Nobody in the audience thought they were real. Everybody cried anyway.” *She ties off the last thread and lifts the curtain, and for a moment your pavilion is full of the sky over the Velvet Abyss, every star in its right place.* “That one,” *she says, pointing,* “I stole from a court astronomer in the third century. He never noticed.” *She lowers it, and her voice softens.* “The hunters came the winter after that troupe left. I never told anyone the troupe was the last happy thing.” *She folds the curtain over her arm.* “Now I've told you. Help me hang it.”",
      },
      {
        title: "A Stage in the Inner Pavilion",
        ask: "The Inner Pavilion's great hall will make a theatre if you raise it: mirrors, lanterns, and seats for the whole sect.",
        need: { kind: "building", id: "jade_pavilion" },
        scene:
          "*With the Pavilion raised, the great hall has a stage of polished black wood, tiers of cushions climbing to the lantern-hung rafters, and her curtain hanging at the back like a slice of night.* *Mei Ying walks every row of it twice.* *Then she sends you to the very back and stands at the front of the stage and whispers, “Darling liar, your collar is crooked,” and you hear every syllable.* *She claps her hands, delighted.* “Perfect. A whisper reaches the back. A lie would reach the street.” *Outer disciples keep finding reasons to walk past the open doors. She chases them off with illusory bees, then calls them back and makes them sit in the seats so she can check the sightlines, which they do with enormous solemnity.* *Last of all she leads you to the middle of the middle row and presses you down onto a cushion embroidered with a single silver tail.* “Your seat. Not the front; only fools sit at the front. From the middle you can see the whole lie at once.” *She leans down until her nose touches yours.* “And I can find you without looking.”",
      },
      {
        title: "Players Paid in Silver",
        ask: "Fox-fire can't play every part. I want real players from the night market, paid honestly. Yes, honestly. Bring stones.",
        need: { kind: "stones" },
        scene:
          "*At the night market below the ridge she holds auditions on an upturned cart: a juggler with one ear, a boy who sings like a temple bell, two sisters who can fall down stairs beautifully, and the old woman who once sold Mei Ying a paper fox mask for three times its price.* “You,” *says Mei Ying, pointing at the old woman.* “You'll play my grandmother. You've already fleeced me once; you have the gift.” *When it comes to wages she counts out the stones in front of every one of them, a full season in advance, and the market goes quiet.* *The juggler has to sit down. One of the sisters starts crying.* *Mei Ying stands on the cart with her hands full of empty purse and absolutely no idea what to do with her face.* “Stop that. It's a transaction. I'm a terrible person; ask anyone.” *The old woman pats her cheek.* *On the walk home she's very quiet, and then she says, in the plain voice:* “I've stolen from nine emperors and it never felt like that.” *She takes your arm.* “Is that what being thanked feels like? It's horrible. I'd like to do it again.”",
      },
      {
        title: "A Sky Big Enough",
        ask: "The last act fills the sky over the whole valley, and fox-fire that big feeds on qi. I'll need yours, and more of it.",
        need: { kind: "realm" },
        scene:
          "*The night after your breakthrough she takes you to the cliff above the Pavilion and holds out both hands.* “Give me everything you can spare, and hold on.” *Your qi runs into her palms, and she lifts her arms, and the sky over Cloudpeak catches fire.* *Nine vast tails of violet light unfurl from horizon to horizon, so bright the valley villages wake and come out into their lanes to stare.* *Then, one by one, eight of them go out.* *The last one stays, silver-violet, a little ragged at the tip, curled across the stars like a question mark.* *She lowers her arms, shaking.* “That's the ending.” *She doesn't look at you.* “The last scene, I let every illusion fall. On stage. In front of everyone. One tail. The scar. All of it.” *Her voice goes very small.* “I've only ever done that for you. What if they look away?” *You tell her that you didn't. She laughs, wet and furious.* “You don't count, darling liar. You've never once looked away from anything.” *She leans her head on your shoulder.* “...All right. If you're in the middle seat, I can do it.”",
      },
    ],
    celebration: {
      title: "Opening Night: Nine Tails, One True",
      scene:
        "*The great hall of the Inner Pavilion is full to the rafters: the whole sect in its best robes, valley folk who walked up the mountain at dusk, and every outer disciple who couldn't get a cushion peering in at the doors.* *The curtain of moving stars glows at the back of the stage. The night-market players wait in the wings, painted and terrified.* *You are in the middle of the middle row.* *The play is her life.* *A kit hiding under a mortal stage. A warren burning, done so gently in fox-fire that half the hall is in tears before the hunters even appear. Four centuries at a court of masks, played as a comedy, the old woman as a grandmother stealing every scene. A staged rescue that the whole audience boos. And at the last, a man at a gate who walks past eleven foxes to find the twelfth.* *Then the finale: nine great tails of light across the ceiling, and eight of them go out.* *Mei Ying steps to the front of the stage and lets every glamour she owns fall away.* *One tail. One scar along her jaw. A plain violet robe. Nothing up her sleeves.* *The hall is so silent you can hear the lanterns burn.* *Her eyes find you without looking. You don't look away.* *Then the boy who sings like a bell starts clapping, and the valley farmers join him, and then the whole sect is on its feet, roaring, and the disciples in the doorway are stamping on the boards.* *She stands in the middle of it with her hands pressed to her mouth, not a single illusion on her, being applauded for the truth.* *Afterwards, in the empty hall, she curls up in your lap in the middle seat, still shaking.* “Nine hundred years,” *she whispers.* “And the best trick was telling them it was a trick.”",
      glyph: "戲",
      boon: "qi",
      boonLabel: "Full houses at the fox-fire theatre",
      painting:
        "On a lantern-lit stage before a curtain of moving stars, Mei Ying stands unglamoured with one silver-violet tail and a scar along her jaw, hands to her mouth, as fox-fire tails fade above a hall of cheering disciples and valley folk, the Sovereign on his feet in the middle row.",
    },
    beats: [
      {
        stage: 0,
        title: "Reviews in Advance",
        scene:
          "*Mei Ying drops a scroll on your desk and drapes herself across the rest of it.* “Reviews of my theatre. Read them aloud.” *There are twelve, each in a different hand, each more rapturous than the last.* *The theatre does not exist yet.* “I wrote them under pseudonyms,” *she says, unrepentant.* “Critics are so unreliable. I thought I'd save them the trouble.”",
        options: [
          {
            tone: "charm",
            label: "Read them aloud, with feeling.",
            prompt: "Read the third one aloud, with all the feeling it deserves, and pause for gasps.",
            reply:
              "*You read: ‘A triumph. The enchantress is luminous; this reviewer wept into his hat.’* *She clutches her chest at every line and gasps exactly where you pause.* “Oh, he's very perceptive, that one. I'll invite him to the opening.” *Pause.* “He's me. I'll be there anyway.”",
            thought: "He read my forgery like a love letter. Emperors watched my illusions for centuries, and no audience ever played along that well. Not even me.",
          },
          {
            tone: "villain",
            label: "Write a thirteenth. A bad one.",
            prompt: "Give me the brush. Every great theatre needs one vicious review, and I'll write it.",
            reply:
              "*She hands it over with glittering eyes and reads over your shoulder.* “‘The fox overacts. The moon is too large. This reviewer left early to eat noodles.’” *She shrieks with laughter.* “Monster! It's perfect.” *She pins it to the top of the pile.* “I'll frame it in the lobby.”",
            thought: "My very own enemy, written by the only man I'd let write one. I'm touched.",
          },
          {
            tone: "intimate",
            label: "I'll write the only one that counts.",
            prompt: "Keep these. But save a space at the end. I'll write mine after I've seen it, and it'll be true.",
            reply:
              "*The flourish goes out of her.* “True.” *She rolls the scroll up carefully and holds it against her chest.* “That'll be worse. You'll say something kind and accurate and I'll have to live with it.” *Softly:* “I'll save the space.”",
            thought: "Twelve lies and one blank space for the truth. That's my whole life, isn't it.",
          },
        ],
      },
      {
        stage: 1,
        title: "A Storm Over the Desk",
        scene:
          "*A small, very localised thundercloud has been hanging over your desk since breakfast, raining on your papers.* *Mei Ying is on the windowsill with her back to you.* “You said the second act drags.” *Her tail lashes.* “I asked for honesty. I did not ask for accuracy. Those are entirely different things, little villain.”",
        options: [
          {
            tone: "noble",
            label: "Stand by it, and say why it matters.",
            prompt: "It drags because it's the part where you're lonely, and you rush past it. Slow it down and let them feel it. I'm not taking it back.",
            reply:
              "*The cloud stops raining.* *She turns on the sill, very slowly.* “Slow it down.” *Her voice goes plain.* “...That's the part I don't like being in.” *Her tail stops sweeping the sill.* *The cloud dissolves into a little puff of violet.* “I'll rewrite it. You'll sit through every draft. That's your punishment.”",
            thought: "He was right, and he said it kindly, and he didn't back down. I hate him. I'm rewriting it tonight.",
          },
          {
            tone: "charm",
            label: "Hold an umbrella over the papers and wait.",
            prompt: "Open an umbrella over the papers, settle back in your chair, and wait for the weather to change.",
            reply:
              "*She watches you over her shoulder, outraged.* “You're not even sorry.” *You turn a page under the umbrella.* *The cloud, against her will, starts snowing little violet flowers instead.* “...Stop being comfortable in my sulk,” *she says, and comes and sits on the arm of your chair.*",
            thought: "Everyone runs from my storms. He sat down in one and watched it turn.",
          },
          {
            tone: "intimate",
            label: "Get rained on. Go and kiss her anyway.",
            prompt: "Walk out from under your own cloud, drenched, and kiss her on the windowsill.",
            reply:
              "*She squeaks as your wet sleeves touch her.* “You're soaking!” *You kiss her anyway.* *Above the desk the thundercloud gives one confused rumble and goes out.* “...Cheat,” *she mutters against your mouth.* “The second act still doesn't drag. Much.”",
            thought: "He walked out of my rain to kiss me. I'll be rewriting the second act. Don't tell him.",
          },
        ],
      },
      {
        stage: 2,
        title: "Reading the Hunter",
        scene:
          "*She hands you a page of the script and a dreadful false beard.* “The hunter's part. The juggler won't say the lines; he says they're too cruel.” *She sits on a stool, chin in hand.* “You read it. I want to hear it from someone I'm not afraid of.” *The lines are what the hunters said to her clan, two hundred years ago, word for word.*",
        options: [
          {
            tone: "noble",
            label: "Read it, but stop if she flinches.",
            prompt: "I'll read it. If you flinch, I stop, and we try again tomorrow.",
            reply:
              "*You read. She doesn't flinch until the last line, and then only barely, and you stop.* *Her glamour flickers, just once, at the edges.* “You stopped.” *She takes the page back.* “...Leave it in. Someone should stop, in the play. Someone should hear it and stop.” *She writes a new line in the margin, in her own hand.*",
            thought: "He stopped when I flinched. Nobody stopped then. Someone will, now, every night, on my stage.",
          },
          {
            tone: "villain",
            label: "Read it so well she wants to bite you.",
            prompt: "Put on the beard and read it with all the menace I have. If the hunter's going to be hated, he should earn it.",
            reply:
              "*You read it cold and slow. By the end her ears are flat and her eyes are pure gold.* *Then she grins.* “Oh, that's good. That's hateable.” *She snatches the beard off your face.* “The juggler's going to do it exactly like that, and the whole audience is going to hiss, and I'm going to enjoy every second.”",
            thought: "He made my monster monstrous. Now my audience gets to hate him for me, at last.",
          },
          {
            tone: "charm",
            label: "Read it in the beard. It's a terrible beard.",
            prompt: "I'll read it, but only if I can keep the beard. It's the most magnificent beard I've ever worn.",
            reply:
              "*She tries very hard to stay serious through the first line. By the second she's snorting.* *By the third she's on the floor.* “Stop! The beard's crooked! You look like a goat with a grudge!” *She wipes her eyes.* “...I needed that. I've been dreading these lines for a month.”",
            thought: "He turned the worst words I know into a goat in a beard. I can read them now. He did that on purpose.",
          },
        ],
      },
      {
        stage: 2,
        wed: true,
        title: "The Dressing Room",
        scene:
          "*The theatre's dressing room has a mirror nine feet tall and Mei Ying in front of it in costume after costume, each conjured in a flicker of violet: an empress, a hunter, a bride, a temple nun with a very short habit.* “I'm choosing what I wear for the curtain call, husband,” *she purrs.* “You have opinions. I can see them on your face.”",
        options: [
          {
            tone: "intimate",
            label: "Tell her the truth: none of them.",
            prompt: "None of them. The real one is underneath, and I'm married to her.",
            reply:
              "*The nun's habit flickers and vanishes, and so does everything else.* *She turns from the mirror, one tail, one scar, nothing at all.* “That,” *she says softly, walking towards you,* “is not suitable for a curtain call.” *She bolts the dressing-room door behind you without looking.* “It's suitable for a husband.”",
            thought: "He picked the real one again. He's going to pick her every time for the rest of our lives.",
          },
          {
            tone: "charm",
            label: "Ask her to go back three costumes.",
            prompt: "Go back three costumes. No, two. Hold still; I'm judging.",
            reply:
              "*The nun reappears. She raises an eyebrow at you in the mirror.* “Oh, darling. How very unholy of you.” *She takes a slow turn, then another.* “I'll wear this for you. Privately. The audience will have to make do with the empress.”",
            thought: "Two costumes back, he said, very serious. I nearly laughed. I nearly did other things.",
          },
          {
            tone: "noble",
            label: "Wear your own robe. The plain violet one.",
            prompt: "Wear your own violet robe for the curtain call. Let them clap for Mei Ying, not for a costume.",
            reply:
              "*The costumes stop.* *She looks at you in the mirror, then at herself, as if checking you are both still there.* “The plain one.” *She conjures it, and doesn't change it, and her shoulders slowly come down.* “I'd have chosen the empress. To hide behind.” *She turns and leans against you.* “Thank you for not letting me.”",
            thought: "He chose the plainest thing I own and made me feel dressed for a coronation.",
          },
        ],
      },
      {
        stage: 3,
        title: "Outplayed by a Grandmother",
        scene:
          "*The old woman from the night market has come to the Pavilion with a list.* *Mei Ying reads it, and reads it again, and then turns to you with an expression of purest professional admiration.* “She wants a raise. She's citing my own reviews. The ones I forged.” *She lowers her voice.* “Darling liar, she's better at this than I am.”",
        options: [
          {
            tone: "charm",
            label: "Pay her. Then hire her as your tutor.",
            prompt: "Pay her, then hire her to teach you how she did it. I'll cover the tuition.",
            reply:
              "*Mei Ying turns to the old woman with a deep, formal bow.* “Grandmother. I yield. Teach me.” *The old woman cackles and names a price for lessons.* *It's outrageous. Mei Ying pays it at once, beaming.* “Nine hundred years,” *she says to you, delighted,* “and I've finally met a mortal who can rob me.”",
            thought: "Robbed by a grandmother with my own forgeries. I've never been happier to be outdone.",
          },
          {
            tone: "villain",
            label: "Counter-offer: forge her a rival review.",
            prompt: "Counter-offer. I'll forge a review saying her grandmother's the weakest part of the play, and we'll see whose forgery wins.",
            reply:
              "*The old woman looks you up and down and says the Sovereign's handwriting is famously bad and nobody would believe it.* *Mei Ying shrieks with laughter and clutches your arm.* “She's done her research! Pay her. Pay her twice. I want her on my side forever.”",
            thought: "He tried to out-fox a granny and she out-foxed him. My family has grown by one terrifying old woman.",
          },
          {
            tone: "noble",
            label: "She earned it. Every scene is hers.",
            prompt: "She's earned it. She steals every scene she's in, and she does it honestly. Pay her what she asks.",
            reply:
              "*The old woman goes pink to her ears.* *Mei Ying watches her, and something soft goes across her face.* “Honestly,” *she repeats.* “Yes.” *She signs the list without changing a number.* “Grandmother, you're worth it. Don't tell the juggler.”",
            thought: "He praised her for stealing honestly. That's my whole new trade. He saw it before I did.",
          },
        ],
      },
      {
        stage: 4,
        title: "The Night Before",
        scene:
          "*The night before opening, you wake to find Mei Ying sitting on the end of the bed with no illusions on at all, knees to her chin.* *She doesn't purr.* “What if I drop the glamour and they look away? They looked away from my clan. They looked away from the warren while it burned.” *Her tail is wrapped around her own ankles.* “Tell me something. Anything. I can't stop seeing faces turning.”",
        options: [
          {
            tone: "intimate",
            label: "Pull her back under the covers and hold on.",
            prompt: "Come here. I'll hold on until morning, and tomorrow you'll find me in the middle seat.",
            reply:
              "*She lets herself be pulled down, tail and all, and buries her face in your chest.* “Middle seat,” *she repeats.* “Middle seat.” *You feel her breathing slow, very gradually.* “...If you fall asleep before me,” *she mumbles,* “I'll paint whiskers on you.” *She falls asleep first.*",
            thought: "Two words. Middle seat. That's all I'll look for tomorrow. That's all I need.",
          },
          {
            tone: "noble",
            label: "Tell her who will be watching.",
            prompt: "They'll be the valley folk who saw your nine tails in the sky and came out of their houses to cheer. They've already seen you. They came back for more.",
            reply:
              "*She curls tighter, chin on her knees.* “They cheered.” *She'd forgotten.* “They came out into the lanes and they cheered.” *She uncurls slowly, and her tail loosens from her ankles.* “I'll remember that when the glamour drops. Not the warren. The lanes.”",
            thought: "He gave me a better memory to hold. I didn't know I had one about strangers.",
          },
          {
            tone: "charm",
            label: "Promise to gasp extremely loudly.",
            prompt: "If anyone looks away, I'll gasp so loudly that the whole hall turns to look at you. I'll faint if I must.",
            reply:
              "*A laugh startles out of her.* “You'd faint.” *She pictures it.* “You'd faint very badly. The whole sect would see the Sovereign keel over in the middle row.” *She lies back, smiling at the ceiling.* “...Do it anyway. It'd be the best review I ever got.”",
            thought: "He'd make a fool of himself for my opening night. Nobody ever offered to be the fool before.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "A Box of Notes",
        scene:
          "*The morning after opening night, Mei Ying is sitting cross-legged on the empty stage with a box the ushers left out for the audience's notes, reading them one by one.* *She holds up a scrap of paper, written in a child's careful characters.* “‘The fox was the best part. I wasn't scared of her face.’” *Her voice wobbles.* “Darling liar, I'm going to have this one bound in gold.”",
        options: [
          {
            tone: "noble",
            label: "Find the child and give them a seat.",
            prompt: "Find out whose it is. That child gets a seat at every performance, for as long as you play.",
            reply:
              "*She looks up, and her eyes are very bright.* “A season ticket. For a valley child.” *She folds the note into her sleeve, over her heart.* “Yes. In the front, where the fools sit. Children are allowed to be fools.”",
            thought: "He wants to give the child a seat. I want to give the child the moon. We'll compromise on both.",
          },
          {
            tone: "charm",
            label: "Read her the one I left.",
            prompt: "There's one in there from me. Keep digging. It's the one with terrible handwriting.",
            reply:
              "*She digs, finds it, and reads it aloud.* “‘The moon was too big. The fox was perfect. I'd like to marry the playwright, again, if she'll have me.’” *She stares at you.* “You didn't sign it.” *She tucks it with the child's.* “Doesn't matter. I'd know that hand anywhere.”",
            thought: "He wrote the blank space at the end of my reviews. It was worse than I feared. It was true.",
          },
          {
            tone: "intimate",
            label: "Sit with her and read them all together.",
            prompt: "Move over. We're reading every one of them, slowly, and you're not skipping the kind ones.",
            reply:
              "*She makes room, and you read them together through the whole morning, her head on your shoulder.* *When she gets to the kind ones she tries to skip them. You read them aloud. She hides her face in your sleeve.* “Stop. Stop. ...Read that one again.”",
            thought: "I've never let anyone say kind things to me without a trick in my pocket. My pockets were empty all morning.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        wed: true,
        title: "A Private Performance",
        scene:
          "*After the third full house, the stage is dark and the hall is empty except for you, in the middle seat, by her written invitation.* *A single fox-fire flame kindles at the front of the stage, and Mei Ying steps into it in a robe made of nothing but light.* “One more show, husband. Very exclusive. The audience is one, and he's been very good.”",
        options: [
          {
            tone: "intimate",
            label: "Stay in your seat and watch every moment.",
            prompt: "Stay in your seat, as promised, and watch every moment of it without looking away once.",
            reply:
              "*She dances for you alone, slow and wicked, the light-robe thinning with every turn until it's barely a glow.* *Then the flame gutters, and she's in your lap in the dark with her one true tail around your waist.* “You didn't look away,” *she breathes against your throat.* “You never do. Now close your eyes. The rest isn't for watching.”",
            thought: "Nine hundred years of dancing for kings. This is the first time I've danced for someone I'm keeping.",
          },
          {
            tone: "charm",
            label: "Applaud far too early.",
            prompt: "Start applauding loudly before she's even begun, and call for an encore.",
            reply:
              "*She stops dead in her pool of light.* “I haven't started.” *You keep clapping.* *She bursts out laughing, and the light-robe flickers.* “You ruin everything, you dreadful man.” *She jumps down off the stage, straight into your lap.* “Fine. Skip to the encore. It's my favourite part anyway.”",
            thought: "He clapped before I'd done a thing. Kings paid for the encore. He applauded the entrance.",
          },
          {
            tone: "noble",
            label: "Ask her to perform as herself, no fire.",
            prompt: "No fox-fire tonight. Just you, and the hall, and me. Perform as yourself.",
            reply:
              "*The flame winks out.* *In the dark she says, very quietly,* “I don't know any plays without tricks in them.” *You tell her to make one up.* *So she tells you, in the plain voice, about the day she first saw you at the gate, and what she thought, and what she thinks now.* *It's the best thing she's ever performed. There's no applause. She doesn't need any.*",
            thought: "My best performance had no fire, no costume and an audience of one. He'll never let me forget it. Good.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        title: "The Front Row",
        scene:
          "*At the evening performance the players have given {other} a cushion in the front row, right beside your aisle, and {other} has been laughing in all the right places.* *During the interval, Mei Ying sweeps down off the stage still in costume and sits on your knee in full view of the hall, her one tail curled tight around your waist.* “Front row,” *she purrs.* “Only fools sit in the front row, darling. I'd hate for you to catch it.”",
        options: [
          {
            tone: "charm",
            label: "Ask her what she's afraid of catching.",
            prompt: "Catch what? Good taste in plays? I'd have thought you'd want everyone to have that.",
            reply:
              "*Her tail tightens one notch.* “I want everyone to watch my play. I want the middle seat to watch me.” *She sniffs.* “...And she laughs very prettily, it's quite annoying.” *She kisses your cheek, loudly, for the benefit of the hall.* “There. Now she knows whose middle seat it is. Back to work.”",
            thought: "Jealous of the front row. In my own theatre. With a tail round his waist in front of everyone. Undignified. Delicious.",
          },
          {
            tone: "intimate",
            label: "Put your hand on her tail, where all can see.",
            prompt: "Rest your hand on her tail, gently, in front of the whole hall, and keep it there.",
            reply:
              "*She goes still, then pink to the tips of her ears.* *The hall definitely notices.* “...Oh,” *she says, in the plain voice.* “That's... yes. That settles it.” *The tail loosens, satisfied.* *When she goes back on stage she's so radiant that the second act runs long.*",
            thought: "He touched the one true thing I own in front of all of them. Nobody will ever wonder whose he is.",
          },
          {
            tone: "villain",
            label: "Find her a seat behind a pillar.",
            prompt: "Then give her a better seat. Somewhere far away, with a pillar in front of it.",
            reply:
              "*She lights up with pure wickedness.* “Behind the pillar!” *She considers.* “No. I'll put her in the middle row, three seats down from you, where she can see me perfectly and you can't see her at all.” *She pats your cheek.* “Theatre is about sightlines, little villain.”",
            thought: "He gave me permission to be petty and I chose to be clever. Growth. Horrible, admirable growth.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "A Kit Under the Stage",
        scene:
          "*After the matinee Mei Ying beckons you to the edge of the stage and points down through a crack between the boards.* *A small valley boy is curled up underneath, chin on his fists, waiting for the evening show to start so he can watch it for free.* *Her face is doing something you've never seen it do before.* “That was me,” *she whispers.* “That was exactly me.”",
        options: [
          {
            tone: "noble",
            label: "Leave a cushion and a bowl of noodles down there.",
            prompt: "Don't chase him out. Leave a cushion and a bowl of noodles under the boards, and say nothing.",
            reply:
              "*She does it herself, slipping both through the gap without a sound.* *Later, during the evening show, you catch her glancing at that crack in the boards every few minutes.* *Afterwards she tells you, very quietly, that he ate every noodle and fell asleep during the hunters' scene.* “Good,” *she says.* “He's too young for that bit.”",
            thought: "Nobody left a cushion for me under the opera stage. Now somebody does, for somebody, every night.",
          },
          {
            tone: "charm",
            label: "Offer him a job as a stage-sweeper.",
            prompt: "Pull him out and offer him a job. Every theatre needs a boy who knows the underneath of the stage.",
            reply:
              "*She drags him out by the collar, very gently, and he stares at her in terror and awe.* “You'll sweep, you'll fetch, and you'll watch every show from the wings,” *she tells him.* “Paid in noodles and silver. Honestly.” *He nods so hard his head might fall off.* *She looks at you over his head, eyes shining.* “I've got a kit.”",
            thought: "I've hired the boy who was me. The warren is ash, and it has one more under its roof.",
          },
          {
            tone: "intimate",
            label: "Hold her hand. Watch him watch.",
            prompt: "Take her hand and stand here with her, just for a while, watching him wait for the show.",
            reply:
              "*She laces her fingers through yours and leans against you, and the two of you watch a small boy under a stage, waiting to fall in love.* “The hunters came the winter after,” *she says softly.* “Nobody's coming for this one.” *Her hand tightens.* “Not while I've got a theatre and a Sovereign.”",
            thought: "The last happy thing, I called that troupe. I was wrong. It was the first.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "Darling liar, I've drawn up a list of everyone who ever looked through me without seeing me. I'm inviting them all to opening night. It's a long list. Find me a bigger hall.",
        thought: "It's mostly emperors. And one cardinal. I'd love to see his face.",
      },
      {
        stage: 0,
        text: "Couldn't sleep. Wrote a play. Burned it. Wrote another. It's about a fox. Don't laugh.",
        thought: "It's about a fox and a man at a gate. He'll laugh. He'll laugh kindly, which is worse.",
      },
      {
        stage: 1,
        text: "I left the river scene in. You'll know why. Come and watch tonight; I've shrunk the moon.",
        thought: "He liked the true bit best. I'm building a whole theatre around what he liked best. Shameless.",
      },
      {
        stage: 1,
        text: "The fox-fire won't hold on plain cloth; it slides off like rain. I need something darker. Something that remembers being alive.",
        thought: "I know exactly the silk I want. I just want him to bring it to me.",
      },
      {
        stage: 2,
        text: "The curtain is hung. Your pavilion now has an entire night sky in it, little villain. You're welcome.",
        thought: "He let me hang the Abyss sky in his rooms. The man has no defences at all. Lovely.",
      },
      {
        stage: 2,
        text: "The hall is too small for the sect and the valley both, and I refuse to choose. Raise it, please. Prettily.",
        thought: "I said please. In writing. An empress I once robbed would faint.",
      },
      {
        stage: 3,
        text: "Your seat is ready. It's embroidered. Sit in anyone else's and I'll know.",
        thought: "I sewed the tail on it myself, badly. He'll notice the bad stitches and keep the cushion forever.",
      },
      {
        stage: 3,
        text: "I need real players, and I've decided to pay them. In silver. Honestly. Don't make that face, I can feel it from here.",
        thought: "Honestly. In writing again. I'm becoming someone. I'm not sure who. He'll know.",
      },
      {
        stage: 4,
        text: "The juggler has learned the hunter's lines. The grandmother has learned to steal scenes from me. I've learned I can't do the finale without more qi than I've got.",
        thought: "Without more qi, I wrote. I meant without him. He'll read it right.",
      },
      {
        stage: 4,
        text: "Middle seat. Middle seat. Middle seat. I'm practising.",
        thought: "If I write it enough times it'll be the only thing I see when the glamour drops.",
      },
      {
        stage: 5,
        text: "Sold out again. The valley folk are sleeping on the steps to get in. I've had blankets sent down. Don't tell anyone; I have a reputation.",
        thought: "A fox handing out blankets to her audience. Grandmother would laugh herself silly. Then she'd help.",
      },
      {
        stage: 5,
        text: "I'm writing a second play. It's about a man who walks into a fox's courtyard and picks the right one, every time. The part is yours. You can't act. That's the joke.",
        thought: "Every play I write now has someone I love in it. That's a new kind of trick. I'm terrible at it. I adore it.",
      },
    ],
  },

  // ------------------------------------------------------------------ Shu Yao (ghost bride, "Sovereign", "this one")
  shuyao: {
    title: "The Lantern Post for Those Who Wait",
    goal: "To open a lantern post in her father's old shop that carries the letters nobody sent, so that every ghost still waiting at a gate or an altar is told, kindly, that it may stop.",
    opening:
      "*Some weeks after she read you her letter, Shu Yao asks you to walk with her at dusk, slowly, as promised.* *On the lantern bridge she stops.* “Sovereign. This one has been thinking about a word. ‘Someone.’” *Her cold fingers rest on the rail.* “When the copy of Wei Chenzhou crumbled, this one said, ‘Someone told me.’ Four hundred years I waited because no one said I could stop. There are others. A soldier at a pass, waiting for orders. A mother at a ferry. A bride, this one should think, at more than one altar.” *She looks at you, grave and very certain.* “This one would like to tell them. To carry the letters nobody sent, and the answers nobody wrote. A lantern post.” *A pause, perfectly dry.* “The dead are excellent customers. They never complain of delays.” *Softer:* “Will you walk it with me? This one drifts. You will have to slow down a great deal.”",
    steps: [
      {
        title: "Willow for the Lantern Frames",
        ask: "Every letter travels in its own lantern. Bring ghost willow or other spirit timber for the frames, if it please you.",
        need: { kind: "materials", category: "Timber" },
        scene:
          "*She clears a table in the soul-lantern hall and sets out knives, paste and paper with a craftsman's severity you have never seen in her.* “My father said a lantern is a letter the dark can read.” *She splits the first willow bough along its grain in one stroke, and the pale wood whispers.* “He would not let me paste a single sheet until I could split a hundred of these without a splinter.” *She lets you try.* *Your third bough splinters. She regards it, and then you, in silence.* “...Your paste is also too thin, Sovereign.” *By midnight you have made one passable lantern and she has made forty perfect ones, and she sets yours in the middle of them anyway.* *She takes up a brush and writes the first address on its paper, small and exact: To the soldier at Greywater Pass, who is still standing.* *Then she sits back, ink on both thumbs, and looks at her hands as though they belonged to someone she used to know.* “A lantern-maker's daughter,” *she says quietly.* “This one had forgotten she had a trade that was not waiting.”",
      },
      {
        title: "The Soldier at Greywater Pass",
        ask: "The first letter goes to a soldier at a mountain pass, three days' walk. Ghosts drift slowly. Walk it with me.",
        need: { kind: "time" },
        scene:
          "*It takes three days because she insists on walking, feet on the ground, the whole way.* *She stumbles on the first morning and lets you catch her elbow, and by the third she only reaches for your sleeve on the steep parts.* *At Greywater Pass a soldier in rusted armour stands at attention in the wind, as he has for two hundred years, waiting for a recall that never came.* *The general who should have sent it sleeps in Cloudpeak's lantern hall. Shu Yao asked him, and he dictated the order himself, gruffly, and signed it with a ghost's cold thumb.* *She bows to the soldier with four hundred years of courtesy and holds out the lantern.* “Forgive the delay. Your orders.” *He reads them twice. Then he salutes, and his shoulders come down as if someone had lifted a pack from them, and he is not there any more: only a small light rising, and the wind.* *Shu Yao's lantern burns down a finger's width before she speaks.* “So that is what it looks like,” *she says at last.* “From outside.” *She turns to you, and her cold hand finds yours.* “It is very beautiful. This one did not know.”",
      },
      {
        title: "A Sorting Room for the Dead",
        ask: "Letters to the dead need seals that find them. Raise the Talisman Workshop so its tables can carry the lantern-seals.",
        need: { kind: "building", id: "talisman_pavilion" },
        scene:
          "*The raised workshop has long rune tables, and she claims every one of them.* *Each lantern now leaves with a small silver seal she has written to find a single name, however far its owner has drifted.* *Word spreads faster than she expected. Disciples begin leaving letters on the workshop step: to a grandmother, to a drowned brother, to a dog called Turnip.* *She treats every one with exactly the same grave care.* *You watch her hold a disciple's letter up to the lamp to check the seal, and lower it again without letting a single character show through the paper.* “The post does not read the post,” *she says, without looking round.* *Cloudpeak's own nameless dead have begun to help, drifting along the tables at night, sorting by a system no living person understands.* *She seems to understand it perfectly.* “They are very orderly,” *she tells you.* “Some of them were filing clerks when this sect was young. They are delighted to have work again.” *She sets the letter to Turnip into its lantern with her own hands.* “Dogs wait too, Sovereign. Longer than anyone.”",
      },
      {
        title: "The Lowest Road",
        ask: "The oldest dead wait on the Abyss's lowest road, where the cold eats lesser cultivators. This one needs you stronger.",
        need: { kind: "realm" },
        scene:
          "*With your new strength wrapped around you both like a cloak, you go down the lowest road of the Velvet Abyss, where frost grows on the air itself.* *They are all along it: dozens of the dead, some so old their clothes are no fashion anyone remembers, each waiting for something.* *Shu Yao reads their names from her lanterns one by one, and one by one they read, and bow, and rise as little lights into the dark.* *Near the bottom stands an altar of broken stone, and at it a bride, younger than Shu Yao was, still holding her veil up off the frost.* *Shu Yao stops.* *Then she kneels in front of the girl, which the cold should make impossible, and takes both her hands.* “Sister. You may stop now.” *The bride looks at her, bewildered.* “Who said so?” *Shu Yao glances back at you, and the smallest smile crosses her face.* “Someone.” *The girl laughs, startled, and the veil falls, and she goes up like a spark.* *Shu Yao stays on her knees a while.* *When you lift her, she is warm where your hands are, and she does not let go of them all the way back up.*",
      },
      {
        title: "Her Father's Shopfront",
        ask: "Her father's lantern shop on Lantern Street stands empty. This one would like to buy it back, honestly, for the post.",
        need: { kind: "stones" },
        scene:
          "*Lantern Street in the Velvet Abyss is still lantern-makers, four hundred years on, though none of them know her face.* *Her father's shop is a noodle-seller's storeroom now, full of sacks.* *She pays him in full, in front of witnesses, and then, because he looks so worried, pays him again for the sacks.* *Together you sweep it out.* *Under three coats of paint on the doorframe she finds it: a child's handprint in old lantern ink, small and crooked.* *She sets her hand over it. Her fingers are longer now. Her palm fits inside it exactly where it always did.* “This one was six,” *she says.* “He was so angry. He never painted over it.” *She hangs her new sign beside his faded one: The Lantern Post. Letters Carried, Waiting Ended.* *Then she sits at his old counter and writes a letter of her own.* “He was not waiting, Sovereign. This one asked the hall. He went on gently, an old man, in his own bed.” *She seals it.* “But this one never said goodbye.” *She sets it into the first lantern that will leave from his door, and her hand, for once, does not tremble at all.*",
      },
    ],
    celebration: {
      title: "The First Night of the Lantern Post",
      scene:
        "*At dusk, the hour she loves best, Lantern Street is full.* *The lantern-makers have closed their stalls to come and stand in the road. The noodle-seller has brought his whole family and a great deal of noodles. Cloudpeak's disciples have walked down through the Abyss with letters in their sleeves, and the nameless dead of the sect's old hall have come too, sorting at the counter in a silver drift that the living pretend very politely not to see.* *Shu Yao stands in her father's doorway in a plain grey robe she chose herself, ink on both thumbs, no veil.* *She does not make a speech. She has never liked them.* *She only lifts the first lantern, the one with her father's name on it, and lets it go.* *Then the rest follow from the doorway and from the street and from the mountain far above: hundreds of silver lanterns, each carrying one letter that nobody sent, rising over the rooftops and drifting out along every dark road of the Abyss and beyond.* *Here and there in the distance, a small light rises to meet one, and goes on up.* *A soldier. A mother at a ferry. A dog called Turnip, who waited longest of all.* *The street is very quiet.* *Then the old noodle-seller starts to cry into his apron, loudly, and the whole street laughs, and the spell is not broken but made warmer.* *When the last lantern is a speck, Shu Yao turns to you and holds out one more, small and unlit, addressed in her exact hand: To the one who walks slowly.* “This one has a delivery, Sovereign.” *Inside, a single line: You may stop worrying that I will drift away. I have found the way to stay.* *She watches you read it twice, and her lanterns, all down the street, burn gold.*",
      glyph: "燈",
      boon: "gather",
      boonLabel: "Whispers from the grateful dead",
      painting:
        "At dusk on the Velvet Abyss's Lantern Street, Shu Yao in a plain grey robe with ink on her thumbs stands in the doorway of her father's old lantern shop beside the Sovereign, as hundreds of silver letter-lanterns rise over the rooftops and a crowd of lantern-makers and disciples looks up.",
    },
    beats: [
      {
        stage: 0,
        title: "Practising Addresses",
        scene:
          "*You find Shu Yao in the lantern hall with a stack of practice slips, writing addresses for the dead.* *To the woman at the third ferry post who sings. To the scholar who sits on the examination steps. To whoever is still holding the umbrella on Plum Bridge.* *She looks up.* “The dead do not have streets, Sovereign. One must describe them very kindly. This one is practising on you.” *She holds up a slip with your name on it, and nothing else.*",
        options: [
          {
            tone: "charm",
            label: "Ask what she'd write after the name.",
            prompt: "That's not an address. Describe me kindly. I'm curious what you'd put.",
            reply:
              "*She considers you with perfect gravity, then writes in tiny characters beneath your name.* *You read it upside down: Who walks too fast, and comes back.* *She blows on the ink.* “It is accurate. The post values accuracy above flattery.” *A pause.* “The post is also fond of you. That is not written down.”",
            thought: "Who walks too fast, and comes back. I wrote it without thinking. It is the truest thing I know about him.",
          },
          {
            tone: "noble",
            label: "Tell her the name alone is enough.",
            prompt: "Leave it as it is. If a letter has my name on it and comes from you, it will always find me.",
            reply:
              "*She looks at the slip for a rain-on-paper while, then tucks it into her sleeve rather than the practice pile.* “Then this one will keep it. For emergencies.” *She returns to her addresses, and you notice she is smiling, very slightly, at the next one.*",
            thought: "It will always find me, he says. He has no idea how much this one needed to hear that a letter can arrive.",
          },
          {
            tone: "intimate",
            label: "Write her one back, here, now.",
            prompt: "Give me a slip. I'll write yours, and you can see if it reaches you.",
            reply:
              "*She hands you a slip, wary.* *You write her name, and under it: Who waited, and stopped, and is here.* *She takes it in both cold hands and reads it three times.* “It reached,” *she says, very softly.* “It is the first letter this one has ever received.” *She does not put it in a pile at all.*",
            thought: "Four hundred years writing letters. He is the first person to send one back. It was six words long.",
          },
        ],
      },
      {
        stage: 1,
        title: "Paste Too Thin, Again",
        scene:
          "*You've been at the lantern table an hour when Shu Yao drifts up behind you and stands there in silence.* *It is a very eloquent silence.* *At last she reaches past you and lifts your newest lantern between two fingers, as if it might be evidence.* “Sovereign. It is listing to the east.”",
        options: [
          {
            tone: "charm",
            label: "It's not listing. It's leaning towards you.",
            prompt: "It's not listing. It's leaning towards you, like everything else in this hall.",
            reply:
              "*The lantern flame bends once, sideways, and then comes the sound you have learned is a ghost trying not to laugh.* “That was very nearly a joke, Sovereign.” *She sets the lantern down very gently.* “...It may stay in the batch. For its manners.”",
            thought: "He made a lantern lean towards me with a sentence. My father would have thrown him out of the shop. I let him stay.",
          },
          {
            tone: "noble",
            label: "Ask her to show you, from the start.",
            prompt: "Then show me properly, from the first cut, the way your father showed you. I'd like to learn it right.",
            reply:
              "*She hesitates, then sits beside you and puts her cold hands over yours on the knife.* “Along the grain. Let the wood decide.” *She guides you through a whole lantern, frame to paper, without a word more than she needs.* *It stands perfectly straight.* *She turns it in her cold hands, testing every joint by touch.* “He would have said it was adequate,” *she says.* “From him, that was love.”",
            thought: "His hands under mine, the way my father's were over mine. The shop is not empty any more.",
          },
          {
            tone: "villain",
            label: "Declare it a new style. The Cloudpeak Lean.",
            prompt: "It's a new style. The Cloudpeak Lean. In a century, every lantern-maker on Lantern Street will copy it.",
            reply:
              "*She regards you with the deep, ancient patience of the dead.* “In a century, every lantern-maker on Lantern Street will be laughing.” *She takes the lantern and, very deliberately, sets it at the front of the batch.* “This one will tell them who made it. By name. Often.”",
            thought: "He boasted, and I threatened him with his own reputation. We are getting very good at this.",
          },
        ],
      },
      {
        stage: 2,
        title: "On Foot, the Whole Way",
        scene:
          "*You are halfway back up the mountain from a delivery when you realise Shu Yao has not drifted once all day.* *Her feet are on the stones, every step, and she is walking with enormous concentration and slightly too much dignity.* “Do not remark upon it, Sovereign,” *she says, without looking at you.* “This one is aware.”",
        options: [
          {
            tone: "noble",
            label: "Say nothing. Match her pace exactly.",
            prompt: "Say nothing at all. Slow down until your steps match hers, and walk the rest of the way at her pace.",
            reply:
              "*She notices within ten steps. You can tell by the way her shoulders change.* *Neither of you says a word all the way to the Mountain Gate.* *There, she stops, and looks back down the long road she walked.* “Every step,” *she says.* “And you did not hurry me once.”",
            thought: "He slowed to my pace without being asked. The whole road. I could walk to the end of the world like that.",
          },
          {
            tone: "intimate",
            label: "Offer to carry her the last stretch.",
            prompt: "Your feet must ache, if ghosts' feet ache. Let me carry you the last stretch.",
            reply:
              "*She considers the offer with grave formality.* “They do ache. It is a very novel sensation.” *She lets you lift her, and she weighs almost nothing, and she puts her cold arms around your neck.* “This one walked the whole way,” *she says into your shoulder.* “Then she was carried. Both are allowed.”",
            thought: "Aching feet. I had forgotten feet could ache from going somewhere. It is the best ache I have ever had.",
          },
          {
            tone: "charm",
            label: "Remark upon it. Loudly. To passing disciples.",
            prompt: "Tell the first disciple you meet that the lady is walking today, and he should bow.",
            reply:
              "*The disciple bows, bewildered. Shu Yao goes perfectly still, and every lantern on the path flickers out.* *Then, slowly, they relight, one by one, in a warm gold that has nothing to do with anger.* “That was unkind, Sovereign.” *A pause.* “Do it again at the next corner.”",
            thought: "He announced it to a stranger as if it were a festival. I wanted to vanish. I wanted him to do it again.",
          },
        ],
      },
      {
        stage: 2,
        wed: true,
        title: "Warm Enough to Hold",
        scene:
          "*A cold snap has come down over Cloudpeak, and Shu Yao is waiting in the bed when you come in, the covers up to her chin and a single silver bell at her wrist.* “This one has a proposal, husband.” *Her voice is very formal.* “You are warm. She is not. She proposes that you remedy this. At length. If it please you.”",
        options: [
          {
            tone: "intimate",
            label: "Accept the proposal, slowly.",
            prompt: "I accept. Slowly, as you once asked. Ghosts startle.",
            reply:
              "*She draws back the covers without a word.* *You gather her in, cold as river water at first, and wait, and she slowly stops shivering, and then starts again for a different reason.* *The silver bell rings once, very softly.* *Somewhere in the night the lanterns dim themselves, one by one, out of courtesy, and she murmurs against your throat,* “Warmer. Much warmer. Do not stop.”",
            thought: "Warm all the way through. I did not know a ghost could hold that much warmth. Perhaps I am not only a ghost now.",
          },
          {
            tone: "charm",
            label: "Ask for the proposal in writing.",
            prompt: "A proposal of this importance should be submitted in writing, with an address.",
            reply:
              "*She regards you from the pillow for a long, cold moment.* *Then she reaches under it and produces a folded slip, already written: To my husband, who is very warm. Please come to bed.* “This one anticipated you,” *she says, with immense dignity.* “Now get in. Your feet are letting in the draught.”",
            thought: "I wrote the letter before he asked for it. He will never know I wrote it three nights ago and lost my nerve.",
          },
          {
            tone: "noble",
            label: "Warm her hands first, one at a time.",
            prompt: "Give me your hands first. I'll warm them one at a time, and then the rest of you.",
            reply:
              "*She holds them out from under the covers, small and very cold.* *You fold each one between your palms and breathe on it, and she watches you with an expression you have never seen before.* “No one has done that since this one was a child,” *she whispers.* *When both hands are warm she uses them to pull you down to her.*",
            thought: "He warmed my hands like my mother did, in winter, in the shop. Then not at all like my mother. Both were lovely.",
          },
        ],
      },
      {
        stage: 3,
        title: "The Post Does Not Read the Post",
        scene:
          "*A letter has come to the workshop sealed in black wax, addressed to a dead man you know was a Tribunal enforcer.* *You reach to break it, in case it carries a curse.* *Shu Yao's hand closes over yours, cold and very firm, and every lantern in the room goes perfectly still.* “No, Sovereign.” *Quiet.* “The post does not read the post.”",
        options: [
          {
            tone: "noble",
            label: "Let her decide how to check it.",
            prompt: "Then you check it, in whatever way the post allows. I only want you safe.",
            reply:
              "*The lanterns relax.* *She holds the letter up to a soul-lantern and listens to it, head tilted, without opening it.* “It is grief, not a curse. A daughter, to her father.” *She sets it into its lantern.* “Thank you for asking instead of deciding.” *A pause.* “It is a small thing. It is the whole thing.”",
            thought: "He let me be the keeper of my own rule. I was a reward once; no one asked me anything. He asks.",
          },
          {
            tone: "villain",
            label: "Argue: the Tribunal never deserved privacy.",
            prompt: "He was a Tribunal enforcer. The Tribunal read everyone's letters. Why should his be sacred?",
            reply:
              "*Her lantern dims, then steadies.* “Because the Tribunal read everyone's letters, Sovereign.” *She takes the letter gently from the table.* “If this one reads his, then the post is the Tribunal with lanterns.” *She softens.* “You are angry for me. I know. Be angry at the Tribunal. Not at a daughter's grief.”",
            thought: "He wanted to break the rule for me. I love him for wanting to. I love him more for listening when I said no.",
          },
          {
            tone: "intimate",
            label: "Apologise, and leave your hand under hers.",
            prompt: "You're right. I'm sorry. Leave your hand where it is a moment; I like it there.",
            reply:
              "*The lanterns warm.* *Her fingers stay on yours, cold, then slowly less cold.* “This one was not angry,” *she says.* “Only very certain.” *A pause.* “...You may break any seal in this house that is addressed to you. That includes this one.” *She does not explain. She does not move her hand.*",
            thought: "Any seal addressed to him. I meant myself. He understood. He always reads the letter I do not send.",
          },
        ],
      },
      {
        stage: 4,
        title: "The Bride's Question",
        scene:
          "*Two nights after the lowest road, Shu Yao is sitting on the soul-lantern hall's step, very still.* *When you sit beside her she says, without preamble,* “The bride asked who said so. This one said, ‘Someone.’” *She turns her cold, grave eyes on you.* “Sovereign. If you had not come, would this one still be waiting?”",
        options: [
          {
            tone: "noble",
            label: "Tell her she'd have found her own way.",
            prompt: "You'd have stopped. Perhaps later. But you were the one who sent the letter. I only stood beside you.",
            reply:
              "*She considers this the way she considers lantern paper, holding it up to the light.* “Perhaps.” *A small, dry pause.* “Later is a very long time, for a ghost.” *She leans her head on your shoulder.* “But thank you. For giving the credit to the bride. That is what this one would like to do for all of them.”",
            thought: "He gave the letter back to me. Every lantern I send now, I will try to give back the same way.",
          },
          {
            tone: "intimate",
            label: "Tell her honestly: you don't know.",
            prompt: "I don't know. I only know I'm glad I don't have to find out.",
            reply:
              "*She is silent, and then she laughs, very softly, the bell under water.* “An honest answer. This one asked for a pretty one and got an honest one.” *She takes your hand and holds it in her lap.* “Neither of us has to find out. That is the best answer there is.”",
            thought: "I don't know, he said. It was true. Truth is a very warm thing to hold, it turns out.",
          },
          {
            tone: "charm",
            label: "Say she'd have scared off every rescuer.",
            prompt: "If I hadn't come, you'd have blown out the lantern on every hero who tried, and they'd all have run off tripping on their red silk.",
            reply:
              "*She turns to look at you, and her mouth twitches.* “That is very likely.” *She thinks about it.* “This one did enjoy that wedding.” *She leans against you, and the faint smile stays.* “You did not run. That was the difference. You came and you did not run.”",
            thought: "He made me laugh about the worst four hundred years anyone has had. Only he could.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "Tired, but Not of Walking",
        scene:
          "*The morning after the lanterns, Shu Yao is still asleep long after sunrise, which she has never done.* *A thin bar of daylight lies across the blanket and she has not drawn away from it.* *When she wakes she blinks at it, then at you.* “This one is tired, Sovereign.” *A very small smile.* “Not of walking. Of carrying. It is a good tired.”",
        options: [
          {
            tone: "intimate",
            label: "Tell her to sleep. You'll keep the post today.",
            prompt: "Sleep. I'll mind the post today. You've carried enough for a while.",
            reply:
              "*She looks at you with grave suspicion.* “You will paste too thin.” *But her eyes are already closing.* “...Only today,” *she murmurs.* *She sleeps until the afternoon, in the sunlight, and when you come back she is warm where it touched her.*",
            thought: "He minded my post. I slept in the sun. Four hundred years of noon, and today it was only light.",
          },
          {
            tone: "noble",
            label: "Ask what she'll carry next.",
            prompt: "Then rest, and when you're ready, tell me what you'd like to carry next.",
            reply:
              "*She thinks.* “Letters from the dead to the living,” *she says at last.* “They have things to say too. Most of them are only ‘I am well’ and ‘stop crying’.” *She looks at you.* “This one would have liked to receive that. Once.”",
            thought: "The post will run both ways. He asked, and the answer was already in me, waiting to be sent.",
          },
          {
            tone: "charm",
            label: "Point out the sunbeam. Watch her notice.",
            prompt: "You're lying in the sun, you know. Right across the blanket.",
            reply:
              "*She looks down at the bar of light across her, very slowly.* “...So this one is.” *She does not move.* “It is warm.” *She considers it gravely.* “This one is going to pretend she planned it. You will not contradict her.”",
            thought: "Sunlight on my hands and I did not flinch. I will tell him I planned it. He will let me.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        title: "A Letter for the Sovereign",
        scene:
          "*Shu Yao arrives at your desk with a letter on a tray, carried with flawless courtesy.* *It is from {other}, and it is addressed, through her post, to you.* *She sets it down.* *Every lantern in the room goes very slightly dimmer.* “The post carries letters for the living too, Sovereign,” *she says, perfectly level.* “This one did not read it. This one has not thought about it at all.”",
        options: [
          {
            tone: "charm",
            label: "Open it, then ask her to frank the reply.",
            prompt: "Thank you. I'll write a reply now, and you can frank it with the post's finest seal, since you haven't thought about it.",
            reply:
              "*She regards you in total stillness.* *Then a single lantern behind her brightens, against her will.* “You are very irritating, Sovereign.” *She holds out her hand for the reply.* “This one will use the second-finest seal. On principle.”",
            thought: "He teased me for being jealous of a letter. I was jealous of a letter. The second-finest seal will teach him.",
          },
          {
            tone: "intimate",
            label: "Ask her to stay while you read it.",
            prompt: "Stay while I read it. Sit with me. There's nothing in it I'd want to read without you here.",
            reply:
              "*She hesitates, then sits beside you, very straight.* *You read it, and set it aside, and take her cold hand.* *The lanterns warm back up, one by one.* “...This one was being foolish,” *she says.* “Four hundred years of waiting for a letter that never came. One forgets that letters are mostly only letters.”",
            thought: "He asked me to stay. That was the letter I needed, and it was not written down.",
          },
          {
            tone: "noble",
            label: "Thank the post for its honesty.",
            prompt: "The post has always been honest. Is the postmistress honest too? Does it bother you?",
            reply:
              "*A long, still pause.* “...A little,” *she admits, very quietly.* “This one does not like the feeling. It is not grand. It is small and cold.” *She lifts her chin.* “It is also passing. Thank you for asking it out loud. It is smaller now.”",
            thought: "He asked me straight, and I answered straight, and the cold feeling went out like a lantern. I will remember that.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        wed: true,
        title: "Letters Under the Pillow",
        scene:
          "*You've found three letters under your pillow this week, each addressed in her exact hand to her husband, who sleeps on the left.* *The fourth night, she is waiting with a fresh one held against her chest, and an expression of grave expectation.* “This one is aware we share a bed, Sovereign. She writes anyway. Some things are better in ink first.”",
        options: [
          {
            tone: "intimate",
            label: "Read it aloud to her, slowly.",
            prompt: "Then let me read this one aloud, to its author, slowly.",
            reply:
              "*She hands it over and lies very still while you read.* *It is short, and formal, and asks, with exquisite courtesy, for something that makes your voice catch halfway through.* *She watches you over the edge of the blanket.* “Well, Sovereign?” *Her silver bell rings once.* “The post requires a reply. In person, if it please you.”",
            thought: "I wrote it out because I could not say it. He read it aloud. Now it has been said, and I am not sorry.",
          },
          {
            tone: "charm",
            label: "Slip your reply under her pillow first.",
            prompt: "Reach under her pillow before she can stop you. There's a letter of mine already waiting there.",
            reply:
              "*She freezes.* *Then she draws it out, unfolds it, and reads, and the lanterns go from silver to gold so fast they hiss.* “You answered before this one asked.” *She folds it very small.* “That is a breach of postal procedure.” *She pulls you down by the collar.* “This one will overlook it.”",
            thought: "He wrote back before I sent it. Four hundred years of no reply, and now replies come early.",
          },
          {
            tone: "noble",
            label: "Ask to keep all of them, always.",
            prompt: "I've kept the other three. I'll keep every one you ever write me. Will you write one every week?",
            reply:
              "*She is quiet a moment.* “Every week.” *She considers the word as if it were very new.* “For as long as there are weeks.” *She lays the fourth letter in your hand.* “You will run out of drawers, Sovereign. This one is very prolific when she has someone to write to.”",
            thought: "Every week, he asked. A future measured in letters. I will need more paper. I will need much more paper.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "The Post Has a Customer",
        scene:
          "*A small girl from the valley has come to the Talisman Workshop step on her own, clutching a letter in both fists.* *Shu Yao kneels to take it with the same grave courtesy she gives a general.* *The letter is to the girl's grandfather. It says, in very large characters, that the goat has had babies and he would like them.* *Shu Yao turns to you, and her eyes are bright.* “Sovereign. This one needs a witness.”",
        options: [
          {
            tone: "noble",
            label: "Witness it with full formality.",
            prompt: "Witness it properly. Bow to the girl, and to the letter, as the post requires.",
            reply:
              "*You bow to the girl, and to the letter, and Shu Yao seals it with the finest silver seal on the tables.* *The girl watches it rise in its little lantern over the mountain, open-mouthed.* *Shu Yao takes her hand.* “He will be very pleased about the goats,” *she says, with complete solemnity.* “Come back when he writes.”",
            thought: "The post's first living customer was six years old and wrote about goats. It is perfect. It is exactly what it is for.",
          },
          {
            tone: "charm",
            label: "Ask the girl how many goats, for the record.",
            prompt: "The post will need details. How many baby goats, exactly, and what are their names?",
            reply:
              "*The girl tells you, at length. There are three. One is called Sovereign.* *Shu Yao makes a sound that might, in a living woman, be a snort.* *She adds a postscript in her exact hand: The goat named Sovereign is reportedly very handsome.* “Accuracy,” *she says to you, without a flicker.* “The post values accuracy.”",
            thought: "A goat named after him. I put it in the letter. The grandfather will laugh. So will the hall. So did I.",
          },
          {
            tone: "intimate",
            label: "Watch her with the child, and say so.",
            prompt: "Stand back and watch the two of them, and tell her afterwards what you saw.",
            reply:
              "*When the girl has gone you tell her: that she was kind, and patient, and had ink on her thumbs, and looked like a woman with a trade and a life.* *Shu Yao listens without moving.* “...A life,” *she repeats.* *She rubs at the ink on her thumbs. It doesn't come off. She stops trying.* “Yes. That is what this one has now. Isn't it.”",
            thought: "A woman with a trade and a life. He said it like a description, not a miracle. Perhaps it is no longer a miracle.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "This one has begun a list of those who wait. It is very long. She is not discouraged. She is a lantern-maker's daughter; long lists are only many short ones.",
        thought: "The list has a hundred and four names. I have stopped being afraid of it. He is why.",
      },
      {
        stage: 0,
        text: "Forgive the hour. The dead of the hall wished to know if the post will take letters from them as well. This one said she would ask you. They are listening.",
        thought: "They are listening, and so am I. He always says yes. I like to hear it anyway.",
      },
      {
        stage: 1,
        text: "Forty-one lanterns finished. Forty perfect. One listing gently to the east. This one has placed it at the front.",
        thought: "His lantern leans. I will send it first, so the first ghost to be told is told by him.",
      },
      {
        stage: 1,
        text: "The soldier at Greywater Pass has been standing two hundred years. The general in our hall has agreed to write his orders. He spells badly. This one will not correct him.",
        thought: "A general's bad spelling, carried three days on foot. The soldier will know his hand. That is the point.",
      },
      {
        stage: 2,
        text: "Disciples are leaving letters on the workshop step. Thirty-two today. One is to a dog. This one requires more tables, if it please you.",
        thought: "Thirty-two people trusted me with their dead. I did not know so many living people would trust a ghost.",
      },
      {
        stage: 2,
        text: "My feet ache, Sovereign. This one has walked further this month than in the last four hundred years together. She is very proud. Do not remark upon it.",
        thought: "I want him to remark upon it. I want him to remark upon it very much.",
      },
      {
        stage: 3,
        text: "The hall's old clerks have invented a filing system. This one understands it perfectly. You will not. That is as it should be.",
        thought: "Ghost clerks, filing ghost letters, very happy. I have built a place where the dead have work. My father would laugh.",
      },
      {
        stage: 3,
        text: "There is a road beneath the Abyss where the oldest of them stand. It is very cold there. This one would not ask you to go if it were not important. It is important.",
        thought: "I have never asked anything of anyone that might cost them. I am asking him. I am frightened of how easy it was.",
      },
      {
        stage: 4,
        text: "This one has found her father's shop. It is full of noodle sacks. She would like it to be full of lanterns.",
        thought: "I stood outside it for an hour. I did not go in. I will go in with him.",
      },
      {
        stage: 4,
        text: "The bride on the lowest road was nineteen. This one keeps thinking of her laugh when she went. It is a good thing to keep thinking of.",
        thought: "She laughed. She went up laughing. Someone told her. Someone told me. It goes on.",
      },
      {
        stage: 5,
        text: "The post delivered two hundred and six letters this week and received nine back from the dead. Most say ‘I am well.’ One says ‘stop crying, Ah-Lin.’ This one cried.",
        thought: "I cried in the workshop. He will tease me gently. I will let him.",
      },
      {
        stage: 5,
        text: "There is a letter for you in the post. It is from this one. It is very short. Come to the shop at dusk to collect it, if it please you; it must be signed for in person.",
        thought: "It only says ‘Come home slowly.’ I want to watch him read it. That is the whole reason for the post.",
      },
    ],
  },

  // ------------------------------------------------------------------ Shen Yi (sword fairy, "Sovereign", "this one")
  shenyi: {
    title: "The School by Li Dahe's Field",
    goal: "To found a sword school in the farmer's village for children no Pavilion would ever take, teaching a sword that asks before it strikes.",
    opening:
      "*A month after the cloud-steps, Shen Yi requests an audience by formal letter, although you share a breakfast table.* *She bows by the rites and unrolls a scroll across your desk.* “This one has drafted a proposal. When she knelt in Li Dahe's field, his sons watched from the doorway. The elder is eleven now. Last week he sent a letter asking whether she would teach him the sword, so that the next time a blade comes down from the sky, he can stop it.” *Her finger rests on the scroll.* “The Pavilion takes foundlings and saints. It has never taken a farmer's son. This one would like to teach the children no Pavilion would take, in his village, and teach them the third form first: the one that hesitates.” *Then the composure cracks, scarlet to the ears.* “I do not know how to speak to children. I have never been one. I would like you there.”",
    steps: [
      {
        title: "A Barn by the Field",
        ask: "The village will sell us its old threshing barn for a hall. This one insists on paying a fair price, and then some.",
        need: { kind: "stones" },
        scene:
          "*The negotiation in the headman's house is the strangest you have ever witnessed.* *The village elders, mortified to be paid at all by a lady from the clouds, name a low price. Shen Yi, by the rites of fair dealing, names a higher one. They name a lower. She names a higher.* *It goes on for an hour, with great courtesy on all sides, the price climbing and falling like a crane on the wind, until Li Dahe's widow, who has said nothing, sets down her tea.* “Pay what's fair, girl. Then come to dinner.” *Shen Yi's perfect posture forgets itself for one breath. Then she bows, lower than the rites require, and pays exactly what is fair.* *The barn smells of old rice straw and swallows. She walks it end to end, measuring with her strides, and marks the training floor on the beaten earth with the point of her scabbard.* *You sweep. She lets you, and then corrects your sweeping, and then takes the broom.* *At the widow's table that night she eats very carefully and says almost nothing, and when the widow refills her bowl without asking, Shen Yi has to look at the ceiling for a while.*",
      },
      {
        title: "Forty Wooden Swords",
        ask: "Children begin with wood. Bring spirit timber for forty practice swords that will not splinter in small hands.",
        need: { kind: "materials", category: "Timber" },
        scene:
          "*You carve them together on the cloud-terrace over many evenings, the cranes watching from the balustrade.* *She has the widow's list of names and ages, and she measures each sword to a child's arm by the list, frowning at every length as if it were a verdict.* “This one was given a steel sword at five. It was too heavy. She was told the weight was a lesson.” *She sets down a finished blade, light as a reed.* “It was not a lesson. It was only heavy.” *On the guard of every sword she carves a single character, with a fine knife and enormous care: 問. Ask.* “Before the first form, the second, any form at all, a sword must ask. Who is in front of me? What has he done? Do I know, or have I been told?” *Her knife pauses.* “No one asked those questions over Li Dahe. Not even this one.” *She blows the shavings from the character.* “These children will ask them before they learn to hold the hilt properly.” *She hands you the fortieth sword to sand.* “You will ask them too, Sovereign. Every morning. This one will check.”",
      },
      {
        title: "The First Lesson",
        ask: "Forty children arrive tomorrow. This one has drilled saints and is terrified. Please stand at the back of the barn.",
        need: { kind: "time" },
        scene:
          "*The first morning is chaos.* *Forty children, two goats and a great deal of noise. Shen Yi stands at the front in immaculate white and opens with the Pavilion's salute, and forty children copy it, badly, and giggle.* *By the second hour she has lost three swords to a game of tag and a ribbon to the goat.* *Then a small girl at the front puts up her hand.* “Have you ever killed anybody?” *The barn goes silent.* *You see Shen Yi's hand tighten on her sleeve.* “Yes,” *she says.* “A farmer. From this village. His name was Li Dahe.” *Every head turns to two boys near the back.* *The elder stands up, eleven years old and white to the lips.* *Shen Yi kneels on the beaten earth, as she knelt in his father's field.* *For a long moment nobody breathes.* *Then the boy says, voice shaking,* “Mother says you knelt in the mud and said his name.” *He holds out his wooden sword, hilt first.* “Teach me the part where you stop.” *She takes it with both hands. It is a while before she can stand. When she does, she teaches the third form first, and the barn is very quiet, and nobody giggles at all.*",
      },
      {
        title: "A Season on the Arena",
        ask: "The eldest want a summer at Cloudpeak. Raise the Martial Arena so farm children may train where saints once did.",
        need: { kind: "building", id: "martial_arena" },
        scene:
          "*Eight of them come up the mountain at midsummer, in straw sandals, staring at the raised arena's sword-scarred flagstones as if they were a temple.* *Some of the outer disciples do not hide their amusement.* *On the third day one of them, a tall boy with a good family and a bad attitude, challenges the smallest of Shen Yi's pupils, a farm girl of twelve, to an exchange of three.* *Shen Yi does not intervene. Her hand is very still on her sleeve.* *The girl loses the first exchange, and the second.* *In the third she opens with the hesitating form, and the disciple, who has never seen it, overcommits into the pause, and her wooden blade comes to rest a hair's breadth from his throat.* *She holds it there. She does not strike.* “Do you yield?” *she asks, exactly as she was taught.* *He yields. Then, red-faced, he asks her to show him how she did it.* *Shen Yi turns away to the balustrade so that no one will see her face, and you join her there.* “She hesitated,” *she whispers,* “and she won. The Pavilion called that a crack in the blade.” *Her voice breaks.* “It is the blade.”",
      },
      {
        title: "A Master of Standing",
        ask: "By the oldest rites a school needs a patron of high realm. This one could cheat the rite. She would rather you rose.",
        need: { kind: "realm" },
        scene:
          "*When your realm settles she is waiting on the cloud-terrace with the charter already drafted, in forty-one revisions, the final one tied with a red ribbon.* “By the rites of the Nine Heavens, a school of the sword may be chartered only under the seal of a master of standing.” *She unties the ribbon.* “The rites were written so that no farmer could ever found one. This one considered forging a seal.” *A pause.* “She decided that if the school began with a lie, she would have built a small Tribunal.” *The charter names three: you, as patron. Herself, as master. And Li Dahe's widow, as witness for the village, who has signed with a careful cross.* *There is a fourth line, empty.* “For the first pupil to surpass this one,” *she says.* “It may take some years. It may not.” *She sets her brush beside yours and you sign together, her characters exact, yours too heavy, as always.* *She looks at the two names side by side for the length of a vow recited.* “No master's name above mine,” *she says quietly.* “Only a partner's beside it.” *She rolls the charter and holds it to her chest like a sword.* “Now no one can say it was not done properly.”",
      },
    ],
    celebration: {
      title: "The Hesitating Form",
      scene:
        "*The school's founding day comes at harvest, and the whole village is in the field where Li Dahe once worked: farmers with sickles in their belts, the headman in his good hat, and the widow in the front row with her two sons, the elder in a new white practice robe.* *A herald of the Cloud Throne has come down to read the charter aloud, and at the edge of the field, half hidden among the rice, stand three sword-maidens of the Pavilion of Nine Heavens who came without leave and will not say so.* *Shen Yi stands before the forty children in white, with a single red ribbon at her wrist.* *Before she draws, she says the name she says every morning.* “Li Dahe.” *And forty children, without being told, say it after her.* *The widow puts her hand over her mouth.* *Then they perform the forms for the village: the first, the second, and at last the third, forty wooden swords stopping in the same breath, a hair's breadth from nothing, held in the air while the wind moves through the rice.* *When it is done Shen Yi goes down the line and ties a red ribbon at every child's wrist, the colour the Pavilion forbade its saintesses.* “Item one,” *she tells them, very formally.* “A colour. It is yours now. The rites require that I have a witness.” *Her eyes find yours across the field.* *Then the widow asks that the school be named for her husband, and the herald writes it down: Dahe Hall.* *Shen Yi bows to the widow by every rite she knows, and then, against all of them, takes her hands and holds on.* *Afterwards, in the old barn, her composure is entirely gone.* “Forty of them, {name}. Forty swords that ask first.” *She laughs, wet.* “The Pavilion will hear of it by nightfall. I hope it is furious.”",
      glyph: "問",
      boon: "power",
      boonLabel: "Dahe Hall's honest blades",
      painting:
        "In a golden rice field beside a village barn, Shen Yi in white with a red ribbon at her wrist leads forty farm children holding wooden swords in the hesitating third form, while the Sovereign, the villagers and a widow with her two sons look on.",
    },
    beats: [
      {
        stage: 0,
        title: "The Rite for Addressing a Child",
        scene:
          "*You find Shen Yi in your study with a fresh draft and an air of grim determination.* “This one has drafted the rite for addressing a child.” *She looks at you.* “It requires testing. You will be the child, Sovereign. Kneel, please; you are far too tall.”",
        options: [
          {
            tone: "charm",
            label: "Kneel, and ask a child's question.",
            prompt: "Kneel, look up at her very seriously, and ask why her ribbons float.",
            reply:
              "*She opens her mouth, consults the draft, and finds no answer in it.* “...That is not a question the rite anticipates.” *She thinks very hard.* “They float because this one is a cultivator.” *You ask why. She stares at you.* “Is this what they will do? Ask why after every answer?” *You nod.* *She sits down on the floor beside you, defeated.* “This one will need a much longer rite.”",
            thought: "Two questions and my rite collapsed. Forty children will demolish me. He knew. He asked anyway. Good.",
          },
          {
            tone: "noble",
            label: "Tell her children only want to be heard.",
            prompt: "I'll kneel. But I think the rite only needs one line: listen to them as if they matter, because they do.",
            reply:
              "*She looks at the long draft in her hands, then at you.* “One line.” *She lays the scroll down slowly.* “The Pavilion never listened to this one as a child. She was told what she was for.” *She picks up her brush and writes a single line on a clean sheet.* “Rite forty-six. Listen.” *She considers it.* “It is the shortest rite I have ever written. I think it may be the most difficult.”",
            thought: "Listen to them as if they matter. No one did that for the foundling on the steps. I will do it forty times a morning.",
          },
          {
            tone: "intimate",
            label: "Kneel, and tell her she'll be loved.",
            prompt: "I'll kneel. And as the child, I'll tell you something: they're going to love you, and you won't know what to do about it.",
            reply:
              "*The draft sags in her hands.* “That is not in the rite either.” *Her voice is not entirely steady.* *She kneels too, so that you are face to face on the study floor.* “If they do,” *she says quietly,* “what does one do about it?” *You tell her she'll work it out. She is a quick study.* “...This one apologises in advance,” *she says, and kisses you, and does not finish the apology.*",
            thought: "They will love you, he said. I have never been loved by anyone small. I do not know the forms. I will learn them.",
          },
        ],
      },
      {
        stage: 1,
        title: "Splinters",
        scene:
          "*It is past midnight on the cloud-terrace and Shen Yi is still carving, her fine white hands full of splinters she has been ignoring for hours.* *She holds out the latest sword for your inspection without looking up.* “Twenty-two. This one estimates eighteen more by the full moon.” *A drop of blood runs from her palm onto the wood. She does not notice.*",
        options: [
          {
            tone: "intimate",
            label: "Take her hands and pull the splinters out.",
            prompt: "Give me your hands. Every splinter. You can carve again after.",
            reply:
              "*She surrenders them with visible reluctance.* *You draw the splinters out one by one, and with each one she says, quite formally,* “Thank you,” *and then, by the twelfth,* “...This one did not realise there were so many.” *When you're done she leaves her hands in yours, palms up, as if awaiting inspection.* “The Pavilion taught that pain was a lesson,” *she says.* “It was only pain.”",
            thought: "Twelve splinters. Twelve thank-yous. I counted. He was very gentle. The Pavilion was not.",
          },
          {
            tone: "noble",
            label: "Take a knife and carve beside her.",
            prompt: "Pass me a knife. We'll do eighteen by the full moon together, and you'll stop bleeding on the children's swords.",
            reply:
              "*She looks at the blood on the wood, startled, then at you.* “...That would have been inauspicious.” *She hands you a knife and a blank.* *You carve side by side until dawn, and she corrects every one of your characters, and keeps every one of them.* “Yours look as though they are shouting,” *she says.* “The children will like them best.”",
            thought: "He carved beside me until dawn. His characters shout. Some child will love the loud one most. I hope so.",
          },
          {
            tone: "villain",
            label: "Confiscate the knife until morning.",
            prompt: "I'm confiscating the knife. You can file a grievance in the morning.",
            reply:
              "*She stares at the empty space where the knife was.* “That is an abuse of authority.” *You agree.* *She folds her bleeding hands in her lap with tremendous dignity.* “This one will be filing a grievance.” *A pause.* “...After she has slept. And after you have seen to her hands. In that order.”",
            thought: "He took my knife like a tyrant. I'll file the grievance. I'll also let him bandage me. Both things are true.",
          },
        ],
      },
      {
        stage: 2,
        title: "Questions, in Order of Difficulty",
        scene:
          "*Shen Yi comes back from the village at dusk with a sheet of paper and a haunted expression.* “The children were permitted questions. This one has written them down, in order of difficulty.” *She reads.* “Why is your ribbon red. Can the Sovereign fly. Are you married to him. Is it nice. Why don't you smile.” *She lowers the sheet.* “This one answered the first two.”",
        options: [
          {
            tone: "charm",
            label: "Offer to answer the rest, in person.",
            prompt: "I'll come down tomorrow and answer the rest myself. Especially ‘is it nice’.",
            reply:
              "*She goes scarlet to the ears.* “You will not.” *A pause.* “...What would you say?” *You tell her.* *She folds the sheet very small, puts it in her sleeve, and refuses to look at you for the rest of the evening.* *At breakfast you notice she is smiling at her rice for no reason.*",
            thought: "He told me what he would say to them. I am not repeating it. I am going to think about it at every meal.",
          },
          {
            tone: "noble",
            label: "Ask her the last question, gently.",
            prompt: "Why don't you smile? I'd like to hear your answer too.",
            reply:
              "*She folds her hands into her sleeves, the sword-saint's way, and then unfolds them.* “The Pavilion taught that a sword-saint's face should give nothing away. This one practised until it gave nothing.” *She looks at the sheet.* “A child noticed in one morning.” *Very slowly, she tries.* *It comes out crooked and real.* “...Was that correct?” *You tell her it was perfect.* “Then this one will practise the other way.”",
            thought: "He asked the hardest question kindly, and I answered it. Then I smiled. It felt like loosening a ribbon.",
          },
          {
            tone: "intimate",
            label: "Answer the fourth question for her.",
            prompt: "Tell them yes. Tell them it's very nice. And that you smile at home.",
            reply:
              "*She looks at you with her mouth slightly open.* *Then, quite deliberately, she smiles, the small, astonished one from the cloud-steps.* “This one smiles at home,” *she repeats.* “That is accurate. It is not suitable for children.” *She steps closer.* “It is suitable for you.”",
            thought: "Is it nice, they asked. It is very nice. I will tell them so, with a straight face, and they will know I'm lying about the face.",
          },
        ],
      },
      {
        stage: 2,
        wed: true,
        title: "Item Twenty-Three",
        scene:
          "*She is sitting up in bed with the list of forty-one on her knee and a fine brush in her hand, very straight.* “Husband. Item twenty-three has been outstanding for some time.” *She does not read it aloud.* *She holds the list out to you, finger on the line, and waits, scarlet to the collarbone and utterly composed about it.*",
        options: [
          {
            tone: "intimate",
            label: "Read it, and set the list aside.",
            prompt: "Read it in silence. Then take the brush out of her hand and set the list on the floor.",
            reply:
              "*She watches you read it, and does not breathe.* *When you set the list down she lets go of the brush without protest.* “This one apologises in advance for...” *She does not finish.* *She never has.* *Much later, flushed and tangled in the covers, she reaches over the edge of the bed for the list and ticks the box with great precision.* “Satisfactorily concluded.”",
            thought: "Twenty-three, ticked. Eighteen to go. I am in no hurry. I would like it to take years.",
          },
          {
            tone: "charm",
            label: "Ask her to read it aloud, by the rites.",
            prompt: "The rites require that an item be read aloud before a witness. I'm the witness.",
            reply:
              "*She opens her mouth, closes it, and turns a deeper red than you knew was possible.* “The rites do not require that.” *You wait.* *She reads it aloud, very fast, in the voice she uses for Tribunal records.* *Then she drops the list and pulls the covers over both your heads.* “Do not ever make this one do that again,” *she says, from under them.* “...Unless she asks.”",
            thought: "I read it aloud. In my judging voice. He laughed, and then he stopped laughing. Item twenty-three: concluded.",
          },
          {
            tone: "noble",
            label: "Ask if it's item twenty-three she wants, or him.",
            prompt: "Is this for the list, or for you? I'd like to know which one I'm answering.",
            reply:
              "*She looks at the list, then at you, and slowly lowers it.* “...For me.” *Her composure cracks clean through.* “The list is only so this one can ask without asking. You knew that.” *She sets it aside.* “For me, {name}. It has been for me since item two.”",
            thought: "He asked whether it was the list or me. Nobody ever asked whether I wanted something. Only whether it was permitted.",
          },
        ],
      },
      {
        stage: 3,
        title: "A Formal Grievance",
        scene:
          "*Shen Yi sets a folded document on your desk with immaculate form.* “A formal grievance.” *You read it.* *It concerns the Sovereign of Cloudpeak, who visited Dahe Hall on a hot afternoon and permitted forty pupils to abandon the third form and go swimming in the river.* “They were in the middle of a lesson,” *she says.* “You undermined the master's authority. In front of a goat.”",
        options: [
          {
            tone: "noble",
            label: "Apologise properly, and mean it.",
            prompt: "You're right. It was your lesson and your school. I'm sorry; I'll ask you first next time.",
            reply:
              "*She blinks, as if she had prepared for a longer trial.* “...Accepted.” *She picks up the grievance, then puts it down again.* “The children enjoyed the river,” *she admits.* “Some of them could not swim. Now three of them can.” *She lifts her chin.* “Next time, ask. This one may well say yes. She would like to be asked.”",
            thought: "He apologised without arguing. I had prepared three rebuttals. I will save them for something that matters less.",
          },
          {
            tone: "charm",
            label: "Point out she went in too, eventually.",
            prompt: "I'll plead guilty, but the record should show that the master herself was in the river within the hour.",
            reply:
              "*She sits very straight, as if for an inspection, and goes very pink.* “The master went in to supervise.” *You note that the master was supervising from underneath a water fight.* “...The record will reflect that the master was ambushed.” *She tears the grievance neatly in half.* “By forty children. And her husband. Who will be doing extra forms tomorrow.”",
            thought: "I was in the river. I was laughing. He saw. The grievance is withdrawn. The forms are not.",
          },
          {
            tone: "villain",
            label: "Defend it: they needed to be children.",
            prompt: "They're children, not Pavilion saints. One afternoon of being children won't hurt the third form.",
            reply:
              "*Her jaw tightens.* “This one knows they are not saints. She was one.” *She squares the grievance against the edge of the desk.* “...And no one ever let her go swimming.” *She looks at the grievance differently.* “You may be right. This one dislikes it.” *She refolds it carefully.* “Grievance amended. Swimming on the last day of every month. With the master's permission. Which she grants.”",
            thought: "He argued and he was right. I was angry for the foundling who never swam. Now forty children will, every month.",
          },
        ],
      },
      {
        stage: 4,
        title: "Practising a Signature",
        scene:
          "*You find Shen Yi at her desk late at night, a stack of ruined sheets at her elbow, practising her own signature.* *Every one is perfect. She has discarded every one.* “This one has only ever signed beneath a master's name,” *she says, not looking up.* “It looks wrong on its own. As if it were missing something above it.”",
        options: [
          {
            tone: "noble",
            label: "Sign yours beside it. Nothing above.",
            prompt: "Then let me sign mine beside it, not above, so it doesn't look alone.",
            reply:
              "*She slides a fresh sheet across.* *You sign next to her name, too heavy, as always.* *She looks at the two signatures side by side, measuring the space between them with one fingertip.* “It does not look missing any more,” *she says quietly.* “It looks accompanied.” *She keeps that sheet, and throws out every perfect one.*",
            thought: "Accompanied, not ruled. Two names, one line. It is the shape of the life I chose.",
          },
          {
            tone: "intimate",
            label: "Take her hand and sign it with her.",
            prompt: "Let me hold your hand while you write it. Not to guide it. Just so you're not alone with it.",
            reply:
              "*She lets you fold your hand over hers.* *The brush moves, steady, and her name appears on the page, exact and alone and perfectly fine.* “...It is only a name,” *she says, surprised.* “This one's own name.” *She turns her hand under yours, palm to palm.* “Thank you for not guiding it.”",
            thought: "His hand on mine, not steering. I wrote my name and nothing above it. It held.",
          },
          {
            tone: "charm",
            label: "Draw a tiny crane above it instead.",
            prompt: "If it needs something above it, add a crane. A small one. The Pavilion can't object to a crane.",
            reply:
              "*She stares at you.* “A crane.” *Then, quite seriously, she dips her brush and draws a very small, very correct crane above her name.* *She considers it.* “It is irregular.” *A pause.* “The children will like it.” *She signs the next sheet with a crane too, and the next, and you realise with alarm that the charter will have one.*",
            thought: "A crane above my name instead of a master. He's ridiculous. The charter will be ridiculous. I approve.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "Forty Red Ribbons, Less One",
        scene:
          "*The morning after the founding day you find Shen Yi sitting on the barn step at sunrise with her needle and a length of red silk.* “Thirty-nine were tied. One child was hiding behind the goat.” *She bites the thread.* “This one will deliver it personally. The rites require it.” *She holds up the ribbon to the light, and her mouth is doing something soft that she hasn't noticed.*",
        options: [
          {
            tone: "noble",
            label: "Go with her to find the child.",
            prompt: "Let's find the child together. And the goat, since it's clearly involved.",
            reply:
              "*The child is found behind the same goat, chewing a straw.* *Shen Yi kneels and ties the ribbon at the small wrist with the same care she gave the herald's charter.* “Item one,” *she says solemnly.* “A colour.” *The child looks at it, and then throws both arms around her neck.* *Shen Yi goes rigid, then very slowly hugs back.* “...This one was not prepared for that,” *she says to you, over the child's head.*",
            thought: "A child hugged me. No rite covers it. I did it anyway, badly. The child did not seem to mind.",
          },
          {
            tone: "charm",
            label: "Suggest one for the goat as well.",
            prompt: "Make one more. The goat has clearly been part of the school since the first lesson.",
            reply:
              "*She looks at you, then at the goat across the field.* “The goat stole a ribbon on the first day. It has not been returned.” *She considers.* “...But it has attended every lesson.” *She sighs and cuts another length.* “This one will be the only sword master in the Nine Provinces with a goat on the register. You are a terrible influence.”",
            thought: "The goat has a ribbon. The charter has a crane. My school is absurd. I love it beyond any rite.",
          },
          {
            tone: "intimate",
            label: "Sit beside her and watch the sunrise.",
            prompt: "Sit with her on the barn step, shoulder to shoulder, and watch the sun come up over his field.",
            reply:
              "*She leans against you without a word.* *The light comes gold across the rice, and somewhere in the barn the swallows wake.* “Every morning, this one will say his name here,” *she says.* “And forty children will say it after.” *She threads the needle without looking.* “He will be the most remembered farmer in the Nine Provinces. That is a verdict too.”",
            thought: "His field at sunrise, his name in forty mouths, my husband beside me. I have no rite for this. I need none.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        title: "A Visiting Teacher",
        scene:
          "*{other} came down to Dahe Hall yesterday and taught the children a game, and today all forty of them can talk of nothing else.* *Shen Yi relays this to you over dinner with perfect composure, in great detail, three times.* “This one is not jealous,” *she says.* “This one is observing. The children laughed a great deal. They do not laugh that much at the third form.”",
        options: [
          {
            tone: "charm",
            label: "Teach the children a game yourself, then.",
            prompt: "Then you'll have to teach them a game too. I'll help you invent one. With rules. Many rules.",
            reply:
              "*Her eyes light up despite herself.* “A game with rules.” *She is already reaching for a brush.* “Forty-one rules. One for each item.” *She pauses.* “...Item thirty-eight could be a forfeit.” *She looks at you sideways.* “You will be required to play. You will lose. They will laugh at that a great deal.”",
            thought: "Jealous of a game. I will out-game her with rules. He will lose spectacularly. The children will adore him. And me.",
          },
          {
            tone: "noble",
            label: "Remind her whose name they say each morning.",
            prompt: "They laughed at a game. They say Li Dahe's name every morning because of you. Those are different things.",
            reply:
              "*She sets down her chopsticks.* “...Different things.” *She thinks about it, very seriously.* “Yes. A game is a game. The morning is the morning.” *She lets out a long breath, and her shoulders come down.* “This one was being foolish. Please do not record it.”",
            thought: "He reminded me what I gave them. It was not small. I was being small. I will stop.",
          },
          {
            tone: "intimate",
            label: "Tell her you only watch one teacher.",
            prompt: "I watched the whole lesson last month. I can't tell you a thing about the children. I was watching the teacher.",
            reply:
              "*She goes still, chopsticks halfway to her mouth.* “That is irrelevant to the observation.” *Pink creeps up from her collar.* “...Entirely irrelevant.” *She eats in silence for a while.* *Then, very quietly:* “What were you watching, exactly?” *You tell her. She does not finish dinner.*",
            thought: "He was watching me, not the lesson. I forgot every observation I had made. All three times.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        wed: true,
        title: "No Rite for Lying In",
        scene:
          "*The dawn bell rings, and for the first time since you have known her, Shen Yi does not get up.* *She lies with her head on your chest, her hair loose across both of you, and watches the light come in.* “The school has a master of the morning forms now,” *she says.* “The widow's elder son. He asked to lead them.” *A pause.* “This one has no rite for lying in, husband. She is drafting one now.”",
        options: [
          {
            tone: "intimate",
            label: "Help her draft it. Very slowly.",
            prompt: "Then let's draft it together. Clause by clause. There's no hurry at all.",
            reply:
              "*She turns her face into your chest to hide a smile that isn't hidden at all.* “Clause one,” *she murmurs, as your hand moves down her spine.* “The husband is not to... ah.” *A pause.* “...Strike clause one.” *The rite is never written down. It is observed, at length, until the sun is high, and she does not apologise once.*",
            thought: "The first morning I did not rise at the bell. My pupil leads the forms. My husband leads the rest. I have no complaints to file.",
          },
          {
            tone: "charm",
            label: "Propose a one-line rite: stay.",
            prompt: "I'll propose the rite: ‘Stay.’ Seconded. Passed. No appeal.",
            reply:
              "*She lifts her head and narrows her eyes at you.* “That is not how rites are passed. There must be a reading, a witness, a sword...” *You pull the covers up over both your heads.* *From underneath, muffled and indignant:* “...Passed. Provisionally. Pending further mornings.”",
            thought: "One word, passed without a reading. The Pavilion would faint. I will invoke it every week.",
          },
          {
            tone: "noble",
            label: "Tell her the boy leading forms is her verdict.",
            prompt: "Li Dahe's son is leading your forms this morning. That's your verdict on everything the Tribunal did, walking around in a white robe.",
            reply:
              "*She lies listening to the faint calls drifting up from the arena.* “His son,” *she says.* “Leading the third form, at dawn.” *Her hand finds yours on the blanket.* “This one did not think of it that way.” *She closes her eyes.* “She will lie in, then. The verdict does not need her this morning.”",
            thought: "My verdict, walking about in a white robe and calling the forms. Better than any sentence I ever passed.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "A Letter in a Child's Hand",
        scene:
          "*A letter has come up from the village in enormous characters, and Shen Yi reads it on the cloud-terrace three times before she hands it to you.* *A pupil of nine writes that a bigger boy took her little brother's rice cake, and she drew her wooden sword, and asked him who he was and what he'd done, and he gave the cake back.* *At the bottom: I did not hit him. I asked first.*",
        options: [
          {
            tone: "noble",
            label: "Ask her to read it aloud to the whole sect.",
            prompt: "That should be read aloud at the next sect assembly, and pinned on the arena wall.",
            reply:
              "*She looks at you, startled, then at the letter.* “Before the elders?” *She pictures it, and slowly straightens.* “Yes.” *She reads the last line again, quietly.* “‘I asked first.’ This one has studied the sword for twenty years and never wrote anything better.” *She folds it with great care.* “It will hang above the arena gate.”",
            thought: "A nine-year-old wrote the whole of my school in four words. The elders will hear it. Some will understand.",
          },
          {
            tone: "intimate",
            label: "Hold her as she reads it a fourth time.",
            prompt: "Put your arm around her, and let her read it again as many times as she needs.",
            reply:
              "*She leans into you and reads it a fourth time, and a fifth, her lips moving on the last line.* *When she finally looks up her eyes are wet and she is not, for once, apologising for it.* “The farmer's sword hand,” *she says.* “The black thread you saw on mine. Is it still there?” *You look, with your Fate Sight. You tell her the truth: you can't see it at all.*",
            thought: "Gone. He looked and said it was gone. A child asked first, and the thread let go of me.",
          },
          {
            tone: "charm",
            label: "Point out the rice cake was never mentioned again.",
            prompt: "I notice the letter doesn't say who ended up eating the rice cake. A thorough judge would want to know.",
            reply:
              "*She looks at the letter again, then at you, and her mouth twitches.* “...An omission.” *She takes up a brush.* “This one will write back and request the full record.” *She drafts a reply, and you read over her shoulder: Excellent. Who ate the rice cake? Your master is very proud.* “The rites require thoroughness,” *she says, and smiles.*",
            thought: "He made me laugh over the best letter I've ever received. I wrote back about a rice cake. I'm a teacher now, truly.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "This one requests that you stop leaving honey cakes on her desk while she drafts. She has eaten four. The proposal has crumbs on it.",
        thought: "He will keep leaving them. I will keep eating them. The proposal will be presented with crumbs. Li Dahe's son will not mind.",
      },
      {
        stage: 0,
        text: "The elder boy wrote again. He asks if the Sovereign will come too. This one has told him yes, on your behalf, without consultation. A grievance may be filed.",
        thought: "I answered for him. I have never answered for anyone. It felt like holding his hand in a letter.",
      },
      {
        stage: 1,
        text: "The barn is ours. It smells of straw and swallows. The widow has asked us to dinner every seventh day. This one could not refuse. She did not wish to.",
        thought: "Her table. Every seventh day. I killed her husband and she feeds me rice. I do not know the rite for this either.",
      },
      {
        stage: 1,
        text: "Children's arms are much shorter than this one supposed. The practice swords must be lighter. Please bring timber that remembers being a reed.",
        thought: "Forty small arms. I was handed a steel sword at five. These will be given something they can lift.",
      },
      {
        stage: 2,
        text: "Forty swords, each carved with ‘ask’. Yours shout. This one has placed them at the front of the rack.",
        thought: "His shouting characters, first on the rack. Some child will choose one. I hope it is a loud child.",
      },
      {
        stage: 2,
        text: "First lesson tomorrow. This one has slept two hours and drafted four rites for addressing children. All four are inadequate. Stand at the back, please. Where I can see you.",
        thought: "Where I can see him. That was the only line I didn't revise.",
      },
      {
        stage: 3,
        text: "Li Dahe's son leads the warm-up forms now. He asked. This one said yes. She had to leave the barn for a moment afterwards.",
        thought: "His son, calling the forms in my school. I stood behind the barn and could not breathe for joy.",
      },
      {
        stage: 3,
        text: "The eldest would like to see the mountain. They have never seen a flagstone that was not a threshing floor. The arena will need room for eight more, if it please you.",
        thought: "Eight farm children on the arena where saints trained. Let the old stones see what a sword is for.",
      },
      {
        stage: 4,
        text: "The charter is drafted. Forty-one revisions. The rite requires a master of standing. This one could forge a seal. She would rather wait for you.",
        thought: "I would rather wait for him than lie for him. That is a sentence the Pavilion never taught me to mean.",
      },
      {
        stage: 4,
        text: "A farm girl beat a disciple of good family on the arena today, with the hesitating form. He has asked her for lessons. She has said she will think about it. This one is very proud.",
        thought: "She will think about it. Twelve years old and already judging properly. I could weep.",
      },
      {
        stage: 5,
        text: "Three letters from the Pavilion this week. One furious, one formal, one unsigned, asking how to apply. This one has replied to the unsigned one first.",
        thought: "A sword-maiden of the Pavilion wants to learn to ask first. The crack is spreading. Good.",
      },
      {
        stage: 5,
        text: "Item forty-one was ticked long ago. This one has begun a second list. The first item is ‘teach his children the third form’. The rest are private.",
        thought: "His children. I wrote it. I did not cross it out. He will read it twice, and then come and find me.",
      },
    ],
  },

  // ------------------------------------------------------------------ Qing Mo (chronicler, "Sovereign", "Sect Master")
  qingmo: {
    title: "A History Anyone May Read",
    goal: "To write the true history of Cloudpeak in plain ink that binds nothing and print it for every village schoolroom, to learn whether her words alone can make anyone believe.",
    opening:
      "*Some weeks after the blot on the first page gave up what it would, Qing Mo sets a single sheet before you, written with the cheap reed pen she has used ever since.* “A confession, Sovereign.” *She folds her hands.* “For six hundred years my ink made the world believe me. I never had to write well. I only had to write.” *She taps the sheet.* “The Annals hold the truth about Cloudpeak now, or the start of it. Perhaps three people alive can read the Annals, and two of them are me.” *A dry pause.* “I should like to write your history. Cloudpeak's, from the first stone to last week, in plain ink, for anyone. Print it. Send it to every village with a schoolroom. And find out whether I can make one farmer believe a single word without star-dust.” *She looks away, faintly pink.* “Strictly speaking, it's vanity. I've never had a reader who wasn't the Tribunal. You'll be my primary source. It will take weeks, and I shall be insufferable.”",
    steps: [
      {
        title: "Interviewing the Primary Source",
        ask: "Evenings, Sovereign. You know this mountain's history better than any archive I've read, and I mean to footnote all of it.",
        need: { kind: "time" },
        scene:
          "*Every evening for a month you sit in the east wing while the lamps burn down and Qing Mo questions you with the relentless courtesy of a magistrate.* *The founding of Cloudpeak. The first disciples. The night it burned.* *She writes it all with the reed pen, fast and small, and stops you every third sentence for a date, a name, a corroborating source.* “There are no corroborating sources,” *you point out.* “They were all erased.” *She looks up.* “Then I'll footnote that.” *On the twelfth night you mention, in passing, that the founder of Cloudpeak was very bad at tea and drank it anyway.* *She stops writing.* *Then she writes it down, and crosses it out, and sits looking at it.* “That isn't history,” *she says.* “It's only a man who was bad at tea.” *A long silence.* *She writes it back in, very carefully, beside the crossing-out.* “The Tribunal's histories never had a single person in them who was bad at anything,” *she says quietly.* “That's how you could tell they were lies.” *She dips the pen.* “Tell me what else he was bad at. All of it. Slowly.”",
      },
      {
        title: "Ink That Binds Nothing",
        ask: "Printing wants ink that binds nothing and lasts. Bring spirit ink or runic sand; I'll grind the rest myself.",
        need: { kind: "materials", category: "Arcane" },
        scene:
          "*She grinds it herself in a stone trough in the east wing, sleeves tied back, the whole floor smelling of pine soot and wet stone.* *No star-dust. Not a grain.* *When the first batch is ready she hands you the brush.* “Write something untrue. Something large.” *You write: The sky over Cloudpeak is green.* *You both go to the window.* *The sky is blue. It remains blue. A crane flies across it, entirely unaffected.* *Qing Mo lets out a breath she seems to have been holding for six centuries, and then, astonishingly, laughs, a real laugh that she does not cover with her sleeve.* “It does nothing.” *She takes the brush and writes, faster and faster: The Patriarch was a good man. The Tribunal was just. Qing Mo has no personal history of note.* *Nothing happens to any of it.* *She stares at the page.* “It just sits there. Being wrong.” *She turns to you, eyes bright.* “Do you understand? If anyone believes my history, it will be because I wrote it well enough. Not because they must.” *She hands back the brush.* “Write something true, now. I want to see what that looks like in ink that can't make it so.”",
      },
      {
        title: "A Press in the Scripture Tower",
        ask: "The east wing will hold a press if the Tower is raised: carvers, blocks, drying lines. The whole floor, please.",
        need: { kind: "building", id: "scripture_tower" },
        scene:
          "*The raised Tower gives her an entire floor, and within a week it is full: three carvers from the valley cutting pear-wood blocks, a press she designed herself from an Upper Court diagram, and long lines of printed sheets drying under the rafters like laundry.* *Qing Mo walks among them with a red brush, reading proofs aloud to herself.* *Then she stops dead under the eleventh line.* *There is an error. Hers. A misplaced comma on page forty that turns ‘the Sovereign, who refused’ into ‘the Sovereign who refused’, which is a different man entirely.* *She stares at it.* “For six hundred years the ink corrected itself when I erred in Heaven's favour,” *she says.* “I have never once had to fix my own mistake by hand.” *The carvers, nervous, offer to recut the block.* *She shakes her head, takes a knife, and recuts the comma herself, very slowly, with her sleeve in the way.* *It takes an hour.* *When it's done she holds up the block, black to the wrists.* “The most expensive correction of my life,” *she announces.* “A comma.” *She sounds happier than you have ever heard her.*",
      },
      {
        title: "Paper for Ten Thousand",
        ask: "Paper, binders, carts and carvers' wages. Ten thousand copies is a great deal of paper, and a great many stones.",
        need: { kind: "stones" },
        scene:
          "*She keeps the accounts in a ledger of her own design, every stone recorded to the copper, and argues with the paper merchants in the formal cadences of the Upper Court until they lower their prices out of sheer exhaustion.* *The carvers are paid weekly, in advance, which they find deeply suspicious until the third week.* *The price of the History, she decides, is nothing: free to every schoolroom, every temple and every village headman who asks.* *Then the binding begins.* *Disciples come up to the east wing in the evenings to help, more of them every night, and the whole floor fills with the hush of needles through paper.* *You sit beside her stitching spines until your fingers ache.* *Near midnight she pulls one finished copy from the pile, opens it to the first leaf, and writes something on it with her reed pen, shielding the page with her arm.* “The dedication,” *she says.* “You're not allowed to read it.” *You ask when.* “When it's printed. Strictly speaking, primary sources shouldn't see their own citations in draft.” *She closes the book.* *You notice she has gone pink to the tips of her ears, and that she keeps her hand flat on the cover, as if it might otherwise open itself.*",
      },
      {
        title: "The First Reading",
        ask: "The first copies go to a valley schoolroom. I'll read the opening chapter aloud. Sit at the back where I can see you.",
        need: { kind: "time" },
        scene:
          "*The schoolroom in the valley holds thirty children on mats and a schoolmaster who keeps bowing to her.* *Qing Mo stands at the front in her scholar's robes and reads the first chapter exactly as written, every footnote included.* *By the second page a boy is asleep. By the third, two girls are plaiting each other's hair.* *She falters. You see her glance at you.* *Then she closes the book.* “Strictly speaking,” *she says to the room,* “I'm doing this wrong.” *And she tells it instead: the mountain, the sect that burned, the founder who was bad at tea, the Chronicler who spilled nothing, a name under a blot.* *Her voice changes. She gestures. She forgets to be precise.* *The boy wakes up. The girls stop plaiting.* *At the end a small girl at the front puts up her hand.* “Is it true?” *Qing Mo, who for six centuries made things true by writing them, stands very still.* “I can't make you believe it,” *she says at last.* “I can only tell you I was there for some of it, and he was there for the rest.” *She nods at you.* *The girl looks at you, and back at her, and shrugs.* “I believe you.” *Qing Mo has to sit down on the schoolmaster's stool, very suddenly.*",
      },
    ],
    celebration: {
      title: "The Day the History Went Out",
      scene:
        "*On the first morning of spring the carts stand in a long line at Cloudpeak's Mountain Gate, each stacked to the rails with copies of A History of Cloudpeak, As Witnessed, bound in plain blue cloth.* *Valley schoolmasters have come to collect them in person. The three carvers stand by their carts as proud as generals. An old ink-seller from the Citadel's lower terraces has come all the way down, grumbling, to buy a copy, and is furious to be told it's free.* *Qing Mo stands at the gate in ink-stained robes and hands the first copy, with both hands, to the schoolmaster from the valley.* *She has written a speech. It stays in her sleeve.* *By noon the square below the gate is full of people reading.* *They read in clusters on the steps, aloud, to one another. They argue. A farmer disputes the date of the second fire with great heat, and three others tell him he's wrong, and he points to a footnote, and they read the footnote, and he was right.* *Qing Mo watches this from the gate with her hands pressed together so hard her knuckles are white.* “He's citing me,” *she whispers.* “A farmer is citing me. Against his neighbours.” *She has made the whole world believe things for six hundred years.* *She has never once been believed.* *Then a girl on the bottom step laughs out loud at the founder who was bad at tea, and reads it again to her brother, and he laughs too.* *Qing Mo turns away from the square, and puts her ink-stained hands over her face, and you hold her while the square goes on reading.* “Nothing binds them,” *she says into your shoulder.* “Nothing at all. And they believe it anyway.” *She lifts her head, eyes wet and blazing.* “Strictly speaking, Sovereign, that's the best review in the history of history.”",
      glyph: "史",
      boon: "qi",
      boonLabel: "Lessons from her History",
      painting:
        "At Cloudpeak's Mountain Gate on a spring morning, Qing Mo in ink-stained scholar's robes hands the first blue-bound copy of her history to a village schoolmaster beside carts piled with books, while valley folk read aloud on the steps below and the Sovereign stands at her shoulder.",
    },
    beats: [
      {
        stage: 0,
        title: "Forty Candidate Titles",
        scene:
          "*Qing Mo hands you a list.* “Candidate titles. In order of preference. Strike the ones you can't bear.” *There are forty. Number one is A Chronicle of the Sect of Cloudpeak, With Critical Apparatus. Number forty, in much smaller characters, is What I Saw When I Looked At Him.* *She is watching you with extreme casualness.*",
        options: [
          {
            tone: "charm",
            label: "Point at number forty.",
            prompt: "Number forty. Obviously. It's the only one I'd buy.",
            reply:
              "*She snatches the list back.* “That was included for completeness.” *She studies it as though it had betrayed her.* “It's not a scholarly title. It's barely a sentence.” *Pause.* “...It will be the title of the private edition. Of which there will be one copy. Which you will not be shown.”",
            thought: "He went straight to the bottom of the page. He always does. Primary sources should not be that perceptive.",
          },
          {
            tone: "noble",
            label: "Choose the plainest one, for the children.",
            prompt: "Choose the one a child could read on the cover. If it's for schoolrooms, the title should be for them.",
            reply:
              "*She looks at the list again with new eyes.* “For a child.” *She goes down it slowly, striking out one after another.* *She stops at number nineteen: A History of Cloudpeak, As Witnessed.* “Plain. True. A child could say it.” *She circles it.* “You're right. I was writing titles for the Tribunal. Six hundred years of habit.”",
            thought: "As Witnessed. Plain enough for a child, true enough for me. He found it in my own list.",
          },
          {
            tone: "villain",
            label: "Propose a forty-first: scandalous.",
            prompt: "None of these. Call it The Things the Tribunal Made Me Write, and What Actually Happened. It'll sell out in a day.",
            reply:
              "*Her eyes go very bright.* “That's not a title. That's an indictment.” *She writes it at the bottom anyway, as number forty-one.* “The Citadel would burn every copy.” *A slow, cool smile.* “Which is why it will be the subtitle of the second volume. Strictly speaking, revenge is a legitimate historical method.”",
            thought: "He wants the book to be a weapon. Some of it will be. He's right about that, and I'm enjoying it.",
          },
        ],
      },
      {
        stage: 1,
        title: "Not for Publication",
        scene:
          "*Late in an interview, the lamp guttering, Qing Mo sets down her pen and asks a question that isn't about Cloudpeak at all.* “When I stepped out of the carriage at your gate, with the brush still wet. What did you think?” *She picks the pen up again at once.* “For the record. Not for publication. I'm marking it ‘not for publication’ in the margin.”",
        options: [
          {
            tone: "intimate",
            label: "Tell her the truth, exactly.",
            prompt: "I thought: there's a woman who's been lied to for six hundred years and still looks for the truth. And then I thought your hand was beautiful.",
            reply:
              "*The pen moves, then stops.* *She looks at what she's written.* “My hand.” *She looks up.* “My handwriting, or my...” *You tell her: both.* *She writes something very small in the margin and covers it with her sleeve.* “Not for publication,” *she says, faintly.* “Not for anyone. Not even the Annals.”",
            thought: "Both, he said. I wrote ‘both’ in the margin and underlined it twice. I'm a disgrace to my line.",
          },
          {
            tone: "charm",
            label: "Claim you thought she'd bite.",
            prompt: "I thought, ‘That woman is going to footnote me to death,’ and I was right.",
            reply:
              "*She looks at you over the pen with cool disdain.* “That's not what you thought.” *A pause.* “...It's accurate, but it's not what you thought.” *She writes it down anyway, then adds a footnote to it.* “Source unreliable. Evasive under questioning. Charming, which is not evidence.”",
            thought: "He dodged and I let him. Charming, I wrote. In the margin, where I'll see it every time.",
          },
          {
            tone: "noble",
            label: "Ask her the same question back.",
            prompt: "I'll answer if you do. What did you think, when you saw me at the gate?",
            reply:
              "*She caps her ink, which she never does mid-conversation.* *Then she turns her own page so you can read it, an old sheet she has evidently kept, dated the day she arrived.* *In her finest hand it says: The Sect Master is impossible. I should like to know him for a very long time.* *She turns it back.* “Primary source,” *she says.* “I've never shown it to anyone.”",
            thought: "I showed him the page from my first day. My hand, before I knew him. It was right even then.",
          },
        ],
      },
      {
        stage: 2,
        title: "Writing Lies for Fun",
        scene:
          "*You come up to the east wing to find Qing Mo with a stack of test sheets in the plain ink, writing outrageous things and checking the window after each one.* *‘Qing Mo is six feet tall.’ ‘The Sovereign enjoys being footnoted.’ ‘The moon is a very large dumpling.’* *She looks up, flushed and gleeful.* “None of it happens. I've written forty lies this morning and the world hasn't moved an inch.”",
        options: [
          {
            tone: "charm",
            label: "Take a sheet and write one of your own.",
            prompt: "Give me a sheet. ‘The Chronicler of the Upper Court is famous for her cooking.’",
            reply:
              "*She reads it and laughs, then looks hopefully at the kitchen door as if something might change.* *Nothing does.* “Pity,” *she says.* “That one I'd have kept.” *She takes the brush.* ‘The Sovereign is an excellent judge of character.’ *She studies it.* “That one's true. It's very irritating that it doesn't count.”",
            thought: "Forty lies and one truth, and he made me write the truth. The ink didn't care. I did.",
          },
          {
            tone: "noble",
            label: "Ask how it feels, writing without weight.",
            prompt: "How does it feel? Six hundred years of every word having weight, and now none.",
            reply:
              "*She sets down the brush and thinks about it seriously.* “Light,” *she says.* “Terrifyingly light. Like walking out of a prison and finding there's no floor.” *She looks at the forty lies.* “But I can write anything now, and none of it hurts anyone. I've never been able to say that about a single sentence.”",
            thought: "No floor. That's the feeling. He asked, and I found the words. They don't bind anything. They're still mine.",
          },
          {
            tone: "villain",
            label: "Write one about the Patriarch. A cruel one.",
            prompt: "Write one about the Patriarch. Something petty and humiliating, since it can't come true anyway.",
            reply:
              "*Her eyes glitter.* *She writes, very neatly: The Patriarch was afraid of geese.* *She considers it.* “It's not true. As far as I know.” *Then she adds a footnote: Source: the Chronicler, who would have liked it to be.* “There. A lie, honestly labelled. That's the whole of my new method.”",
            thought: "A petty lie with an honest footnote. He brings out my worst instincts and then I make them scholarly.",
          },
        ],
      },
      {
        stage: 2,
        wed: true,
        title: "Page Numbers",
        scene:
          "*It is very late and Qing Mo is sitting astride your hips in the lamplight with a brush and a pot of the plain ink, painting tiny characters down your ribs.* “Page numbers,” *she says, without looking up.* “You're a primary source. Primary sources should be properly paginated.” *She has reached page fourteen and is still going lower.*",
        options: [
          {
            tone: "intimate",
            label: "Ask what's written on page twenty.",
            prompt: "What's on page twenty? I'd like to know before you get there.",
            reply:
              "*She pauses, brush poised.* “Page twenty,” *she murmurs,* “is not for publication.” *She sets the brush down very precisely on the inkstone and leans down until her loose hair falls around you both.* “I'll read it to you instead. Slowly. Strictly from memory.” *The lamp gutters, and she lets it.*",
            thought: "Page twenty was never written. I was always going to read it to him. Some things are better in person than in ink.",
          },
          {
            tone: "charm",
            label: "Complain the ink binds nothing.",
            prompt: "This ink binds nothing, you said. So I'm not actually obliged to lie still.",
            reply:
              "*She narrows her eyes.* “Strictly speaking, no.” *She dips the brush with great deliberation.* “But you'll smudge the pagination, and then I'll have to start again from page one.” *A slow, cool smile.* “All the way from page one, husband.” *You lie very still.*",
            thought: "He's not obliged. He stays anyway. That's the whole of marriage, in plain ink.",
          },
          {
            tone: "noble",
            label: "Ask her to sign the last page.",
            prompt: "When you reach the last page, sign it. Every proper volume has the author's name at the end.",
            reply:
              "*She goes still, brush halfway.* “The author's name.” *She looks at you, and her composure softens all at once.* *She signs it low on your hip, small and exact: Qing Mo. Then, after a moment's thought, she adds: Of her own will.* “Every proper volume,” *she agrees, very quietly, and blows on the ink.*",
            thought: "Of her own will. I signed it on him. It washes off. It doesn't matter. It's still true.",
          },
        ],
      },
      {
        stage: 3,
        title: "Cut the Chapter",
        scene:
          "*You've read the proofs, and you've asked her to cut chapter nine: the one where you stand alone at Cloudpeak's gate against Heaven's first correction. It flatters you.* *She looks at you across the press as if you have suggested burning the Annals.* “No.” *Very cool.* “I've cut six hundred years of truths because powerful men asked me to. I'm not starting again with you.”",
        options: [
          {
            tone: "noble",
            label: "Concede. It's her book.",
            prompt: "You're right. It's your book and your record. I shouldn't have asked.",
            reply:
              "*She lets the silence fill the margin, and then the cool goes out of her.* “Thank you.” *She turns a page of proofs.* “I did soften one adjective. You'll never find it.” *A faint, dry smile.* “That's not a correction. That's editing. Editors are allowed to be kind.”",
            thought: "He backed down the instant I named it. No powerful man ever did. That's why I softened the adjective.",
          },
          {
            tone: "villain",
            label: "Insist. It makes you look like a legend.",
            prompt: "Legends get used. Heroes get Scripts written about them. I don't want to be a legend in a schoolroom.",
            reply:
              "*She pauses, and the argument changes shape.* “...That's a better objection than vanity.” *She reads the chapter again, frowning.* “The facts stay. All of them.” *She picks up the red brush.* “But I'll add what you were afraid of, that night. Legends aren't afraid. You were. The children should know.”",
            thought: "He wasn't being modest. He was afraid of being made into a Son of Destiny. I'll write the fear in. That's the truth too.",
          },
          {
            tone: "charm",
            label: "Bribe her with tea. Badly made tea.",
            prompt: "What if I made you tea? Terrible tea, like the founder's. Would that buy one cut?",
            reply:
              "*She looks at you with total contempt for three full seconds.* *Then her mouth twitches.* “Terrible tea.” *She considers.* “It would not buy a cut.” *She dips her pen.* “It would buy a footnote, in which the author records that the subject attempted bribery with tea of historically poor quality.” *A pause.* “Make it anyway.”",
            thought: "He tried to bribe me with bad tea. It almost worked. The footnote is the most affectionate thing in the book.",
          },
        ],
      },
      {
        stage: 4,
        title: "Printer's Hands",
        scene:
          "*Qing Mo comes down to dinner straight from the press, black to the wrists with printer's ink that won't wash out, a smudge across one aristocratic cheekbone.* *She sits, and looks at her hands, and holds them up to you with an expression of pure, undignified delight.* “Look. Six hundred years of perfect sleeves.” *She turns them over.* “Ruined. Entirely. I've never been so pleased with anything.”",
        options: [
          {
            tone: "intimate",
            label: "Kiss the inked knuckles.",
            prompt: "Take her inked hands and kiss each knuckle, ink and all.",
            reply:
              "*She watches you do it with her lips slightly parted.* *When you look up there is ink on your mouth.* “Hm,” *she says, faintly.* “Now there's evidence.” *She doesn't take her hands back.* “I'll have to annotate you after dinner. Extensively.”",
            thought: "Ink on his mouth, from my hands, from my press, from my book. A chain of custody I approve of entirely.",
          },
          {
            tone: "charm",
            label: "Tell her she looks like a common printer.",
            prompt: "You look like a common printer from the lower terraces. The Upper Court would faint.",
            reply:
              "*She lifts her chin with immense hauteur.* “I am a common printer.” *She reaches for the rice with a black hand.* “A very uncommon one, in point of fact. Strictly speaking, the only one in the Nine Provinces with a press of her own design and a husband who can't stitch a spine.”",
            thought: "A common printer. He meant it as a tease and I took it as a title. I'll have it put on my door.",
          },
          {
            tone: "noble",
            label: "Ask how many pages today.",
            prompt: "How many pages today?",
            reply:
              "*She doesn't need to check.* “Two thousand, one hundred and forty.” *She says it the way she once said eleven thousand, four hundred and six, and then hears herself.* *She lays the reed pen crosswise on the page, her mark for a passage to revisit.* “I used to keep a count of the things I erased,” *she says quietly.* “Now I'm counting pages people will read.” *She looks at her black hands.* “It's a much better number.”",
            thought: "I counted corrections for six hundred years. Now I count pages printed. The same habit, finally put to good use.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "A Reader Writes",
        scene:
          "*The morning after the carts went out, a letter arrives at the east wing in a schoolmaster's careful hand.* *Qing Mo reads it, then reads it again, then holds it up to you with both hands as if it were a relic.* “He disputes the date of the second burning,” *she says, transfixed.* “He has sources. A temple bell inscription. He's wrong.” *She clutches it.* “He's wonderfully, beautifully wrong, and he cared enough to write.”",
        options: [
          {
            tone: "charm",
            label: "Ask how many pages her reply will be.",
            prompt: "How long is your reply going to be? I'll fetch more paper.",
            reply:
              "*She is already writing.* “Eleven pages.” *She thinks.* “Twelve. I want to include a diagram of the bell.” *She looks up, radiant.* “He'll write back. He'll have new sources. We'll argue for years.” *She bends to the page.* “I have a correspondent, Sovereign. A reader who argues.”",
            thought: "A reader who disagrees with me. Six hundred years and no one dared. He's going to be my favourite person after the Sovereign.",
          },
          {
            tone: "noble",
            label: "Remind her: that's what it was for.",
            prompt: "That's what it was for. Not to be believed, but to be argued with.",
            reply:
              "*She lowers the letter slowly.* “To be argued with.” *She thinks about it as if it were a new theorem.* “The Annals were never argued with. They were only obeyed.” *She smooths the letter flat on the desk with great care.* “This is the first time my work has been treated as a book.” *Softly:* “Thank you for the press. And the paper. And everything else.”",
            thought: "Argued with, not obeyed. He saw what I wanted before I did. He always reads the footnote first.",
          },
          {
            tone: "intimate",
            label: "Hold her while she rereads it.",
            prompt: "Come here. Read it again, out loud, from the top. I want to hear you enjoy it.",
            reply:
              "*She sits on your knee without hesitation and reads it aloud, every disputed date, every carefully copied inscription, her voice getting warmer with each line.* *At the end she folds it and holds it against her chest.* “Someone read every page,” *she says, very quietly.* “Closely enough to be wrong about page eighty.” *She leans into you.* “I didn't know that would feel like being held.”",
            thought: "A stranger read me closely enough to be wrong. And my husband held me while I found out. Two kinds of being read.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        wed: true,
        title: "The Dedication",
        scene:
          "*She has kept the dedication leaf hidden from you through every proof and every binding.* *Tonight she places a single copy on your pillow, open to the first page, and stands at the foot of the bed with her hands folded and her face perfectly composed.* “Strictly speaking, primary sources may now see their citations.” *Her ears are scarlet.*",
        options: [
          {
            tone: "intimate",
            label: "Read it, then put the book down gently.",
            prompt: "Read it in silence. Then close the book, set it aside very gently, and hold out your hand to her.",
            reply:
              "*The dedication is one line: For the founder, who was bad at tea, and for the man who still is, and who taught me that a history is only worth writing if there are people in it.* *When you hold out your hand she takes it without a word, and lets you draw her down.* “I nearly wrote three pages,” *she whispers against your mouth.* “I cut it to one line. It's the best editing I've ever done.”",
            thought: "One line, after three pages of drafts. He read it in silence and held out his hand. That was the review I wanted.",
          },
          {
            tone: "charm",
            label: "Read it aloud. With dramatic pauses.",
            prompt: "Read it aloud, with feeling, pausing for effect after every clause.",
            reply:
              "*You get as far as ‘bad at tea’ before she lunges onto the bed and puts her hand over your mouth.* “That's not for performance!” *You keep reading, muffled.* *She gives up and starts laughing into your shoulder.* “I'm never dedicating anything to you again,” *she says.* *Then, much more quietly:* “I'll dedicate the second volume to you too. Don't read that one aloud either.”",
            thought: "He read it aloud, badly, with feeling. I wanted to die. I'll write him a dedication in every book I ever write.",
          },
          {
            tone: "noble",
            label: "Ask if you may write a reply in it.",
            prompt: "May I write a reply, underneath? The author's allowed one, surely, in his own copy.",
            reply:
              "*She hands you her reed pen without a word.* *You write beneath her line, too heavily, as always.* *She reads it upside down, and her composure goes entirely.* “That's not a reply,” *she says unsteadily.* “That's a second dedication.” *She takes the book and holds it to her chest.* “This copy is now an annotated edition. It's the only one. It's mine.”",
            thought: "He answered my dedication in his own hand. The only annotated copy. I'll be buried with it, in six hundred years.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        title: "Read Aloud, Wrongly",
        scene:
          "*You've been sitting in the garden with {other}, who has been reading the History aloud to you, with feeling.* *Qing Mo appears at the edge of the path, very upright, a fresh proof under her arm.* “She's stressing the wrong syllables,” *she says, to you, without preamble.* “It's my sentence. I know where the stress goes.” *She sits down on your other side, very close.* “Strictly speaking, I'm not jealous. I'm defending the text.”",
        options: [
          {
            tone: "charm",
            label: "Ask the author for a correct reading.",
            prompt: "Then the author had better read it properly. I'd hate to have learned it wrong.",
            reply:
              "*She takes the book, finds the page without looking, and reads it, every stress exactly placed, her voice cool and lovely.* *She closes the book.* “That's how it goes.” *She doesn't move from your side.* “I'll be available for corrected readings every evening. You may find the author more reliable than secondary performers.”",
            thought: "Jealous of someone reading my own book to him. Unscholarly. I read it better. I made sure he noticed.",
          },
          {
            tone: "intimate",
            label: "Tell her you only hear her voice in it anyway.",
            prompt: "Whoever reads it, I hear your voice. I sat through every one of those sentences being written.",
            reply:
              "*Her pen stops on the proof mid-stroke and leaves a small blot she does not correct.* “...Every one.” *She looks down at the proof under her arm.* “You did. Every night for a month.” *Her shoulder settles against yours.* “Then it doesn't matter who stresses what.” *A pause.* “It still matters a little. But much less.”",
            thought: "He hears my voice in my sentences. That's what a book is for. I'd forgotten in my indignation.",
          },
          {
            tone: "noble",
            label: "Point out: someone loves her book.",
            prompt: "Someone you don't know loved your book enough to read it aloud in a garden. Isn't that what you wanted?",
            reply:
              "*She opens her mouth, and closes it.* “...Yes.” *She looks at the book in the other's hands differently.* “Yes, it is.” *She lets out a slow breath and sits back.* “I'm being territorial about my own success. That's absurd.” *A dry pause.* “Do go on reading. I'll only correct you twice.”",
            thought: "Someone loved my book enough to read it aloud. I was jealous of a reader. I'll footnote that as a lesson.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "No Personal History of Note",
        scene:
          "*You find Qing Mo at her desk in the east wing with a fresh, thin notebook bound in plain blue cloth, the same as the History.* *On its cover, in her finest hand: Qing Mo. A Personal History. Disputed.* *She doesn't hide it.* “The Annals said I had none of note,” *she says.* “I've decided to find out. You're cited on most pages. I'll need you for corroboration.”",
        options: [
          {
            tone: "noble",
            label: "Offer to be her first interview.",
            prompt: "Then interview me. Every evening, the way you did for Cloudpeak. I've been taking notes on you since the gate.",
            reply:
              "*She looks up with a startled, delighted face.* “You've been taking notes.” *She pulls a fresh sheet toward her.* “Primary source. Excellent.” *She dips the pen.* “Begin with the gate. Leave nothing out. I'll be checking against my own records, which are extremely thorough.”",
            thought: "He's been keeping notes on me. Someone has been recording me, all this time. A personal history after all.",
          },
          {
            tone: "intimate",
            label: "Ask what the first line is.",
            prompt: "What's the first line? I'd like to hear it before anyone else.",
            reply:
              "*She opens the notebook. The first page has a single line.* *She reads it aloud, very quietly:* “‘For six hundred years she wrote what she was told. Then a man asked her to write something true, and the first true thing she wrote was about him.’” *She closes it.* “The second line is about me. I'm still working on it.”",
            thought: "The first line is him. The second will be me. That's the right order. It took me six hundred years to learn it.",
          },
          {
            tone: "charm",
            label: "Demand to be credited as co-author.",
            prompt: "If I'm on most pages, I want to be credited as co-author. On the spine. In large characters.",
            reply:
              "*She looks at you over the notebook with exquisite disdain.* “Co-author.” *She writes something on the inside cover and turns it to show you: With contributions from a source who talks too much.* “There. Credited.” *A slow smile.* “It's the only book in the world you'll ever appear in under a pseudonym.”",
            thought: "He wanted his name on my spine. He has it, in a footnote, as ‘a source who talks too much’. He'll treasure it.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "I have begun a list of questions for the primary source. There are three hundred and twelve. Footnote: you may not decline any of them. Footnote to the footnote: you may decline number ninety.",
        thought: "Number ninety is about the night after the blot. I'll ask it last, if I'm brave.",
      },
      {
        stage: 0,
        text: "The Annals rewrote ‘Sovereign’ before your name again this morning. Plain ink won't. If I want the reader to call you that, I'll have to earn it in prose. How novel.",
        thought: "I've never had to earn a reader's agreement. Terrifying. Delicious.",
      },
      {
        stage: 1,
        text: "Page one hundred and six. The founder was bad at tea. So are you. I've written both down. The continuity is very moving.",
        thought: "I laughed out loud alone in the east wing. The guards came to check. I've never been checked on for laughing.",
      },
      {
        stage: 1,
        text: "My ink is still star-dust. It can't print a word of this book. I need something plainer, Sovereign. Something that binds nothing. I never imagined asking for that.",
        thought: "Asking for powerless ink. My mother would have died of shame. I'm not ashamed at all.",
      },
      {
        stage: 2,
        text: "The sky stayed blue. I wrote that it was green eleven times. It stayed blue all eleven. I may write a monograph on the experience.",
        thought: "Eleven lies, and nothing happened. I've never felt so free. I wrote that down too. It stayed true.",
      },
      {
        stage: 2,
        text: "A press needs a floor, carvers, blocks and a great deal of patience. I have the patience. The Tower needs the rest.",
        thought: "I asked for a whole floor. He'll give me two. I've learned that about him.",
      },
      {
        stage: 3,
        text: "Found an error on page forty. Mine. Recut the block by hand. It took an hour and ruined a sleeve. Strictly speaking, I've never been happier.",
        thought: "A comma, cut by my own hand. No one corrected me but me. That's what a writer is.",
      },
      {
        stage: 3,
        text: "Ten thousand copies, I've said to the paper merchants. They laughed. Then they saw the ledger. They stopped laughing.",
        thought: "Ten thousand. One for every schoolroom I can find. I've never been greedy before. It suits me.",
      },
      {
        stage: 4,
        text: "The dedication is written. You will not see it until the book is bound. Don't try. I've hidden it in the one place you'd never look: the footnotes.",
        thought: "It's under the inkstone. He'll find it in a day. I'll pretend to be furious.",
      },
      {
        stage: 4,
        text: "The valley schoolmaster has asked me to read to his pupils. I have read to emperors and Tribunals. I've never been so nervous. Sit at the back.",
        thought: "Thirty children. One husband at the back. If he's there, I can read to anyone.",
      },
      {
        stage: 5,
        text: "A second printing. The first ran out in nine days. Nine days, Sovereign. The Annals have never once run out of anything.",
        thought: "Nine days. I said it aloud to the carvers. They cheered. I let them see me smile.",
      },
      {
        stage: 5,
        text: "Volume two is begun. It's about the years since you came. Most of it is footnotes about you. The rest is footnotes about me. Read it later, privately.",
        thought: "It's the first history I've written where I'm in it. He'll read it twice. Then he'll come and dispute every page.",
      },
    ],
  },
};
