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
        "*They hang it at noon from a frame of black Wastes oak in the square where her father's forge once stood, and the whole of Furnace Town is there.* *Families who drifted off to the warlords' smithies have walked back in the night with their bundles on their backs; the headman has been carried down in a chair and refuses to stay in it.* *Forty farmers stand at the front with their new ploughshares over their shoulders like a guard of honour, and every one of the crooked stamps is in the headman's field.* *The six apprentices haul the rope, red-faced and sweating and shoving each other for the front, and Yan Ming stands under the bell in a clean apron she has already got soot on.* *She reads the rim aloud first, the outside, where everyone can see: her father's name, and the town's, and the year the mountain did not take her.* *The inside she doesn't read. She glances at you, and that's enough.* “He promised you a bell,” *she tells the square, in a voice big enough for a war.* “He died before he could make it. His daughter's late. Sorry. She was busy not dying.” *The town laughs, and some of them cry, and she puts your hand on the hammer with hers.* *You strike it together.* *The note goes out over the ash fields, over the cold chimneys that are already smoking again, all the way to Emberthroat, which rumbles once, sulkily, and goes back to sleep.* *It rings a long time, and doesn't crack.* *When the hum finally fades Yan Ming throws both arms around your neck in front of everyone and kisses you hard enough to leave soot on your teeth.* “Two bells,” *she says against your mouth.* “One for my home. One for his. I'm the best smith in the world, Sovereign, and I'm never letting you forget it.”",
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
            thought: "He out-schemed me with my own stubbornness. Nobody's ever managed that. I'm proud of him, the snake.",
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
              "*She goes completely still, and then very red under the soot.* “Don't say things like that in the forge doorway, Sovereign.” *A long pause.* *Very quietly:* “...Louder than him. Definitely louder. And a better grip than yours.”",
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
            label: "That vow said 'no soot in the marriage bed'.",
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
              "*She holds them out, wary, as though you might find something wrong with them.* *You wash each finger, each burn, each old callus, and she goes very quiet.* “Nobody does that.” *Her voice is thick.* “Nobody's ever... my hands are just my hands.” *She pulls you into the water by your collar before she can cry about it.*",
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
              "*She looks at you a long time.* “You can't possibly.” *A pause.* “...You're lying for me.” *She kisses you, hard.* “It's the nicest lie anyone's ever told me. Don't stop.”",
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
              "*She looks down at you, outraged.* “That's cheating.” *She doesn't move.* *After a while her fingers find your hair, and her shoulders come down for the first time in a year.* “...This is resting, then,” *she says, surprised.* “Huh. It's not as bad as I thought.”",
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
              "*You tell her: forty ploughs, six apprentices, a town's forges lit, a bell that didn't crack.* *She listens with her eyes shut, very still.* *When you finish she says nothing for a long time.* “Say it again,” *she says finally.* “Slower. I want to remember it when I'm old and shouting at somebody.”",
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
              "*She takes your wrist, turns it so the little bell catches the lamplight, and looks at it for a long moment.* “It won't wear through. I made the cord out of the same wire I used for the big one.” *Softly:* “It'll last as long as Furnace Town's does. That's the idea.”",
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
            thought: "He read my forgery like a love letter. Nobody's ever played along that well. Not even me.",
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
              "*The cloud stops raining.* *She turns on the sill, very slowly.* “Slow it down.” *Her voice goes plain.* “...That's the part I don't like being in.” *A long pause.* *The cloud dissolves into a little puff of violet.* “I'll rewrite it. You'll sit through every draft. That's your punishment.”",
            thought: "He was right, and he said it kindly, and he didn't back down. I hate him. I'm rewriting it tonight.",
          },
          {
            tone: "charm",
            label: "Hold an umbrella over the papers and wait.",
            prompt: "Open an umbrella over the papers, settle back in your chair, and wait for the weather to change.",
            reply:
              "*She watches you over her shoulder, outraged.* “You're not even sorry.” *You turn a page under the umbrella.* *The cloud, against her will, starts snowing little violet flowers instead.* “...Stop being comfortable in my sulk,” *she says, and comes and sits on the arm of your chair.*",
            thought: "He made himself at home in my storm. Nobody's ever stayed in one long enough to see it turn.",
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
              "*You read. She doesn't flinch until the last line, and then only barely, and you stop.* *She's quiet a long time.* “You stopped.” *She takes the page back.* “...Leave it in. Someone should stop, in the play. Someone should hear it and stop.” *She writes a new line in the margin, in her own hand.*",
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
              "*The costumes stop.* *She looks at you in the mirror for a long moment, then at herself.* “The plain one.” *She conjures it, and doesn't change it, and her shoulders slowly come down.* “I'd have chosen the empress. To hide behind.” *She turns and leans against you.* “Thank you for not letting me.”",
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
              "*She's quiet a long time.* “They cheered.” *She'd forgotten.* “They came out into the lanes and they cheered.” *She uncurls slowly, and her tail loosens from her ankles.* “I'll remember that when the glamour drops. Not the warren. The lanes.”",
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
            thought: "He clapped before I'd done a thing. Nobody's ever applauded me for just walking on.",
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
            thought: "I've hired the boy who was me. Nine hundred years, and the warren has one more under its roof.",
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
        thought: "I said please. In writing. Ye Mo would faint.",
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
          "*It takes three days because she insists on walking, feet on the ground, the whole way.* *She stumbles on the first morning and lets you catch her elbow, and by the third she only reaches for your sleeve on the steep parts.* *At Greywater Pass a soldier in rusted armour stands at attention in the wind, as he has for two hundred years, waiting for a recall that never came.* *The general who should have sent it sleeps in Cloudpeak's lantern hall. Shu Yao asked him, and he dictated the order himself, gruffly, and signed it with a ghost's cold thumb.* *She bows to the soldier with four hundred years of courtesy and holds out the lantern.* “Forgive the delay. Your orders.” *He reads them twice. Then he salutes, and his shoulders come down as if someone had lifted a pack from them, and he is not there any more: only a small light rising, and the wind.* *Shu Yao stands very still for a long time.* “So that is what it looks like,” *she says at last.* “From outside.” *She turns to you, and her cold hand finds yours.* “It is very beautiful. This one did not know.”",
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
              "*She looks at the slip for a long moment, then tucks it into her sleeve rather than the practice pile.* “Then this one will keep it. For emergencies.” *She returns to her addresses, and you notice she is smiling, very slightly, at the next one.*",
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
              "*There is a long pause, and then the sound you have learned is a ghost trying not to laugh.* “That was very nearly a joke, Sovereign.” *She sets the lantern down very gently.* “...It may stay in the batch. For its manners.”",
            thought: "He made a lantern lean towards me with a sentence. My father would have thrown him out of the shop. I let him stay.",
          },
          {
            tone: "noble",
            label: "Ask her to show you, from the start.",
            prompt: "Then show me properly, from the first cut, the way your father showed you. I'd like to learn it right.",
            reply:
              "*She hesitates, then sits beside you and puts her cold hands over yours on the knife.* “Along the grain. Let the wood decide.” *She guides you through a whole lantern, frame to paper, without a word more than she needs.* *It stands perfectly straight.* *She looks at it for a long time.* “He would have said it was adequate,” *she says.* “From him, that was love.”",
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
              "*She is quiet a long time.* “Because the Tribunal read everyone's letters, Sovereign.” *She takes the letter gently from the table.* “If this one reads his, then the post is the Tribunal with lanterns.” *She softens.* “You are angry for me. I know. Be angry at the Tribunal. Not at a daughter's grief.”",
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
              "*She considers this for a long time, the way she considers lantern paper.* “Perhaps.” *A small, dry pause.* “Later is a very long time, for a ghost.” *She leans her head on your shoulder.* “But thank you. For giving the credit to the bride. That is what this one would like to do for all of them.”",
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
              "*When the girl has gone you tell her: that she was kind, and patient, and had ink on her thumbs, and looked like a woman with a trade and a life.* *Shu Yao listens without moving.* “...A life,” *she repeats.* *She looks at her inky thumbs a long time.* “Yes. That is what this one has now. Isn't it.”",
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
};
