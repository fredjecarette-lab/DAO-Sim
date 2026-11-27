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
};
