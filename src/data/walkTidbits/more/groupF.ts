import type { WalkTidbit } from "../types";

export const TIDBITS_MORE: Record<string, WalkTidbit[]> = {
  yingxue: [
    {
      id: "yingxue_spruce_resin",
      minAffection: 15,
      look: "summer",
      title: "Resin and Lies",
      text: "Late summer, and the pines along the trail weep amber. Ying Xue pries a bead of resin loose with her knife and pops it in her mouth. “Ranger gum. Chewed it since I was four.” She works her jaw. “Lu said it glues your teeth shut if you lie. Ate the band's honey once. Said a bear did it.” Sniff. “Chewed a week, waiting to stick. Owned up on the eighth day.” Deadpan: “Bear never confessed.”",
      choices: [
        { label: "Chew a bead yourself and tell her one true thing", tone: "right", r: 2, qi: 18, trust: 4, msg: "She listened, chewing, and pronounced your teeth still free, which by ranger law made you honest." },
        { label: "Lie outrageously and see if your jaw sticks", tone: "demon", d: 2, qi: 20, affection: 5, msg: "Your jaw stayed loose, and she sniffed that Lu's rule only ever worked on rangers under ten." },
        { label: "Gather clean resin for her knife grips", tone: "neutral", qi: 22, affection: 2, trust: 2, skillXp: { skill: "foraging", amount: 25 }, msg: "You filled a pouch with clean amber, and she used it to reseat the grips of both her knives." },
      ],
    },
    {
      id: "yingxue_first_snow_day",
      minAffection: 45,
      look: "winter",
      title: "First Snow",
      text: "The first snow of the year comes down on the ridge, slow and fat, and Ying Xue stops dead in it. “Rangers don't count birthdays. Mine got lost.” She sniffs the flakes. “Lu picked one. First snow. Every year he found me something. Owl feather. Good flint. Once a whole hare, cooked.” She brushes snow off her sleeve. “Nobody's known the day since the tomb.” A beat. “Queen doesn't. Don't make it a feast.”",
      choices: [
        { label: "Give her the best thing you carry, unwrapped", tone: "right", r: 2, qi: 20, trust: 5, msg: "She turned your gift over twice, sniffed it, and tucked it inside her collar without a word." },
        { label: "Swear she gets a gift every first snow, from you", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She called it a dangerous promise in snow country, and looked at the sky as if counting winters." },
        { label: "Snare her a hare before the snow fills the runs", tone: "neutral", qi: 24, affection: 2, trust: 2, skillXp: { skill: "hunting", amount: 30 }, msg: "Your snare took a fat hare at dusk, and she cooked it exactly the way Lu used to, badly." },
      ],
    },
    {
      id: "yingxue_head_cold",
      minAffection: 75,
      title: "When the Nose Goes",
      text: "Spring rain on the lower trail, and Ying Xue has a head cold. She sniffs the air for the twentieth time and gets nothing, and her face, which never moves, moves. “Old Tuo was the band's best nose. Forty years. Then it went.” She wipes her nose on her sleeve. “Ranger who can't smell can't hunt. He walked out on the ice one night. Nobody stopped him.” Quiet: “Three days mine's been gone. Feels like the tomb.”",
      choices: [
        { label: "Tell her you keep her for herself, not her nose", tone: "right", r: 3, qi: 22, trust: 5, msg: "She stared at the rain a long while, then said “Stupid cat,” and leaned her shoulder on yours." },
        { label: "Promise to drag her back off any ice she walks on", tone: "demon", d: 2, qi: 24, affection: 5, msg: "“You would,” she said, almost pleased, and kept hold of your sleeve until the rain stopped." },
        { label: "Brew her pine-needle tea for the cold", tone: "neutral", qi: 26, affection: 3, trust: 2, skillXp: { skill: "alchemy", amount: 25 }, msg: "By the second cup she sneezed, caught woodsmoke from a village a li off, and very nearly smiled." },
      ],
    },
    {
      id: "yingxue_sleeping_through",
      minAffection: 90,
      title: "Thirty-Three Nights",
      text: "Night on the high ledge, the stars hard and close, and Ying Xue lies with her head on your knee, not asleep. “Tomb taught me to wake every hour. Check the door. Check the dark.” Sniff. “Did it four years after. In the lodge. At the Citadel. Every hour.” She is quiet a long time. “Thirty-three nights now, I sleep straight through. Counted.” Her hand finds your wrist and stays. “Only when you're in the room, Big Cat. Thought you should know.”",
      choices: [
        { label: "Stay still and keep watch so she can sleep now", tone: "right", r: 2, qi: 28, affection: 3, trust: 3, msg: "She slept on the ledge until the stars turned, and did not once wake to check the dark." },
        { label: "Tell her every night from now on, then", tone: "demon", d: 2, qi: 26, affection: 6, msg: "She sniffed, said that was the greediest thing a cat ever said, and did not argue." },
        { label: "Ask what she dreams, now she sleeps through", tone: "neutral", qi: 30, affection: 2, trust: 3, msg: "“Snow, and tracks, and you at the end of them,” she said, already half asleep." },
      ],
    },
  ],

  lengshuang: [
    {
      id: "lengshuang_minister_fang",
      minAffection: 15,
      look: "winter",
      title: "Minister of the Archives",
      text: "A white stoat darts across the snowy trail, stops, and stands up to stare at you both. Leng Shuang stares back. “In Our tenth winter a stoat lived in the Citadel archives. We named him Minister Fang.” She watches it go. “We fed him from Our own plate. He sat beside Us while the uncles held council.” A pause long enough to freeze. “He bit the chancellor once. He was the only minister We ever had who did not lie. That is all.”",
      choices: [
        { label: "Leave a strip of dried meat on a rock for it", tone: "right", r: 1, qi: 18, trust: 4, msg: "The stoat crept back for it, and the Queen watched until it was gone, as if granting an audience." },
        { label: "Ask whether you may apply for Minister Fang's post", tone: "demon", d: 2, qi: 20, affection: 5, msg: "“You bite more often,” she said, and walked on with the corner of her mouth not quite under command." },
        { label: "Follow its tracks to see where it dens", tone: "neutral", qi: 22, affection: 2, trust: 2, skillXp: { skill: "hunting", amount: 25 }, msg: "The tracks led to a hollow under a pine, and she declared the den properly appointed for a minister." },
      ],
    },
    {
      id: "lengshuang_copper_short",
      minAffection: 45,
      look: "travel",
      title: "A Copper Short",
      text: "Market day in the village below, and the noise of it climbs the ridge. Leng Shuang stops to listen. “At nineteen We left the Citadel in a maid's cloak. One night only. The uncles never learned of it.” Her gaze stays on the stalls. “We wished to buy a sugar crane. We had never paid for anything. We were one copper short.” A long silence. “The old man gave it to Us for nothing. He said I frowned too prettily to be poor.”",
      choices: [
        { label: "Go down and buy her a sugar crane, paid in full", tone: "right", r: 2, qi: 20, affection: 3, trust: 3, msg: "She carried the sugar crane all the way back up the ridge and could not bring herself to bite it." },
        { label: "Say she owes that old man a copper, with interest", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She considered it gravely, then announced that the debt was now yours, since you had heard of it." },
        { label: "Ask what she did with the crane", tone: "neutral", qi: 24, affection: 2, trust: 3, msg: "“Ate it on the Citadel wall at dawn,” she said, “and was sick, and did not regret it.”" },
      ],
    },
    {
      id: "lengshuang_steady_hand",
      minAffection: 75,
      title: "The Steady Hand",
      text: "Rain turns to sleet on the ruined shrine's roof, and Leng Shuang sits beneath it with her bare right hand open on her knee. “The night of the uncles, We signed three warrants. At the first, Our hand shook so the ink spattered. We wrote it again. And again.” She closes the hand. “By the third uncle it was steady.” A silence long enough to freeze. “I am afraid of that. Not that I did it. That by the third it was easy.”",
      choices: [
        { label: "Tell her a hand that remembers shaking is not cold", tone: "right", r: 3, qi: 24, trust: 5, msg: "She looked at her hand a long while, then laid it in yours, and it was trembling, just slightly." },
        { label: "Say you would have signed a fourth for her", tone: "demon", d: 2, qi: 22, affection: 5, msg: "“There was no fourth,” she said, very coldly, and then, very quietly, “Thank you.”" },
        { label: "Sit with her in silence until the sleet stops", tone: "neutral", qi: 28, affection: 2, trust: 3, skillXp: { skill: "meditation", amount: 25 }, msg: "The sleet stopped after an hour, and so, you noticed, had the small tremor in her hand." },
      ],
    },
    {
      id: "lengshuang_the_braid",
      minAffection: 90,
      look: "summer",
      title: "Three Strands",
      text: "A warm wind tears along the ledge at dusk and pulls Leng Shuang's braid loose, white hair everywhere. She does not reach for it. “Mother braided it last. The morning she died.” Her voice is very even. “Since then no one has touched Our hair. We braid it Ourself, by feel, without a mirror.” She turns her back to you and kneels on the stone, crown in her lap. “Frostveil way. Three strands, over and under.” Softly: “Your hands, {name}. If you please.”",
      choices: [
        { label: "Braid it slowly, exactly as she tells you", tone: "right", r: 2, qi: 28, affection: 3, trust: 3, msg: "She named each turn under her breath, and when you tied it off she touched the braid as if it were new." },
        { label: "Braid it, and keep one strand round your finger", tone: "demon", d: 2, qi: 26, affection: 6, msg: "She felt the tug, said “That is not the Frostveil way,” and did not ask you to let go." },
        { label: "Ask her to teach you until you have it right", tone: "neutral", qi: 30, trust: 4, msg: "It took you four tries; she corrected each without impatience, and wore the fourth to court." },
      ],
    },
  ],

  duguxue: [
    {
      id: "duguxue_hedgehog",
      minAffection: 15,
      look: "battle",
      title: "The Startled Hedgehog",
      text: "A gusting wind on the pass whips Dugu Xue's hair across her eyes for the third time. Her sword flicks up, and a hand's length of black hair drifts away down the slope. “Better.” She laughs at your face. “Always cut it like that. Sixteen, I took too much. Yan Ming laughed for a month. Said I looked like a startled hedgehog.” She runs a hand over the ragged edge. “Still won every bout that week. Hedgehogs bite.”",
      choices: [
        { label: "Offer to even the ends with your knife", tone: "right", r: 1, qi: 18, trust: 4, msg: "She sat still for it, which she never does, and flinched only once, laughing at herself." },
        { label: "Call her Hedgehog, then dodge", tone: "demon", d: 2, qi: 22, affection: 5, skillXp: { skill: "might", amount: 25 }, msg: "You dodged the first swipe but not the second, and she laughed all the way down the pass." },
        { label: "Hand her a cord to tie it back", tone: "neutral", qi: 20, affection: 2, trust: 2, msg: "She tied it with a soldier's knot, tested it against the wind, and grudgingly approved." },
      ],
    },
    {
      id: "duguxue_on_foot",
      minAffection: 45,
      look: "travel",
      title: "She Walks Everywhere",
      text: "A mule train plods along the valley road below, bells clanking. Dugu Xue watches it with a scowl. “You've noticed. I walk. Everywhere.” She kicks a stone off the ledge. “Clan put me on a horse at twelve, after the Tomb. It bolted. I hit it. It threw me in a ditch.” A bark of laughter. “Never got back on. Told everyone horses are slow.” She points her sword at you. “They are slow. Say otherwise and we fight.”",
      choices: [
        { label: "Say you'll walk beside her, wherever it is", tone: "right", r: 2, qi: 20, trust: 5, msg: "She grunted that you'd regret it in the Wastes, and shortened her stride to match yours anyway." },
        { label: "Bet her a jar she can't sit a mule for ten paces", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She took the bet, sat the mule for nine paces, and declared the jar won on a technicality." },
        { label: "Agree, very gravely, that horses are slow", tone: "neutral", qi: 24, affection: 3, trust: 2, skillXp: { skill: "vitality", amount: 25 }, msg: "She raced you down to the valley road on foot to prove it, won, and was insufferable." },
      ],
    },
    {
      id: "duguxue_rust",
      minAffection: 75,
      title: "Rust",
      text: "In a ruined shrine on the ridge a sword lies across the altar, rusted to the guard. Dugu Xue picks it up and the blade flakes in her hand. “Some cultivator left it. Peace, probably.” She sets it down very carefully. “Tomb had a rack of these by the door. Swords nobody came back for.” She laughs, but short. “That's what scares me. Not dying. Heaven runs out of wars, you stop needing me, and I hang on a wall.”",
      choices: [
        { label: "Tell her she'd be wanted with no war at all", tone: "right", r: 3, qi: 24, trust: 5, msg: "She didn't answer, but she walked closer than a sword's length from you the whole way down." },
        { label: "Promise to fight her every morning till she's old", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She laughed outright, shook on it like a duel, and set the first bout for dawn." },
        { label: "Scour the old blade clean and lay it back", tone: "neutral", qi: 26, affection: 2, trust: 3, skillXp: { skill: "forging", amount: 25 }, msg: "Under the rust the steel was still sound, and she said so twice, as though it mattered a great deal." },
      ],
    },
    {
      id: "duguxue_sword_hand",
      minAffection: 90,
      title: "The Sword Hand",
      text: "After the rain, on the high ledge, Dugu Xue sits with her sword across her knees and her sword hand open, palm up. A pale scar runs across it, old and thick. “Tomb, second night. Held a broken point to the bone.” She doesn't close the hand. “Clan rule: never let anyone hold your sword hand. Held hand, dead hand.” She looks at you sideways, almost shy, and lays the open palm in yours. “Nobody's touched it. Nineteen years.” Very quietly: “By the Tomb. Don't let go.”",
      choices: [
        { label: "Hold it gently and keep very still", tone: "right", r: 2, qi: 28, affection: 3, trust: 3, msg: "You held it until the light went, and her other hand stayed on her sword from habit, and she laughed at it." },
        { label: "Lace your fingers through hers and keep them", tone: "demon", d: 2, qi: 26, affection: 6, msg: "She graded your grip a sloppy guard, tightened it herself, and did not let go all the way home." },
        { label: "Trace the scar slowly with your thumb", tone: "neutral", qi: 30, affection: 2, trust: 3, msg: "She shivered once, blamed the cold, and let you learn the whole length of it." },
      ],
    },
  ],

  yanming: [
    {
      id: "yanming_charcoal_brows",
      minAffection: 15,
      title: "Charcoal Eyebrows",
      text: "Autumn, and farmers below the ridge are burning leaves, sparks drifting up the slope. Yan Ming swats one away from her face and laughs. “Habit. I was nine, leaned over Da's crucible to watch the pour. Whoosh. No eyebrows.” She touches one now, checking. “Drew them back on with charcoal for a month. Badly. Furnace Town called me Surprised Ming.” Her big laugh rolls down the hill. “Still check them every pour. Every single one.”",
      choices: [
        { label: "Assure her both eyebrows are present and splendid", tone: "right", r: 1, qi: 18, affection: 2, trust: 3, msg: "She thanked you with a sooty thumbprint on your nose, which she swore was a smith's blessing." },
        { label: "Draw a surprised face on her cheek with charcoal", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She let you finish, returned the favour with a moustache, and wore hers proudly all the way home." },
        { label: "Help the farmers keep the sparks off the barn", tone: "neutral", qi: 20, affection: 2, trust: 2, skillXp: { skill: "farming", amount: 25 }, msg: "You beat out three stray embers, and Yan Ming declared you fit to stand a forge watch." },
      ],
    },
    {
      id: "yanming_iron_tops",
      minAffection: 45,
      look: "winter",
      title: "Iron Tops",
      text: "Snow on the village road below, and a boy sits crying over a cracked iron spinning top. Yan Ming is down the slope before you can speak, and mends it on a flat stone with her little hammer in twenty strokes. Walking back she's quiet, then laughs. “Every winter I make toys. Tops, little horses, a bird that whistles. Leave them on doorsteps in Furnace Town. Nobody knows.” She grins. “Soft work's bad for a smith's name. Keep it shut, Sovereign.”",
      choices: [
        { label: "Offer to help her make this winter's toys", tone: "right", r: 2, qi: 20, trust: 4, skillXp: { skill: "forging", amount: 25 }, msg: "She set you to filing whistles, and you made the worst iron bird in the Wastes, which she kept." },
        { label: "Threaten to tell Furnace Town who leaves them", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She threatened to temper you, laughed, and bought your silence with a mug of spiced ale." },
        { label: "Ask what the boy's top was made of", tone: "neutral", qi: 22, affection: 3, trust: 2, msg: "“Cart nail, badly forged,” she said, and lectured on cheap iron until the village was out of sight." },
      ],
    },
    {
      id: "yanming_left_ear",
      minAffection: 75,
      look: "summer",
      title: "The Left Ear",
      text: "A waterfall roars beside the trail in the summer heat, and Yan Ming stands with her head tipped, right ear to the falls, then left. Her face goes still. “{name}.” Your name, not your title. “Left side's going. A little, these two years.” She rubs the ear. “Da went the same way. Last ten years he couldn't hear his own bells. Struck them and watched my face to know.” She tries a laugh, and it cracks. “A smith who can't hear the fold ring. That's what scares me.”",
      choices: [
        { label: "Walk on her left side from now on", tone: "right", r: 3, qi: 24, trust: 5, msg: "You moved to her left without a word, and she noticed, and bumped your shoulder hard enough to bruise." },
        { label: "Tell her she'll hear you if you have to roar", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She laughed loud enough to drown the falls and dared you to try roaring at her across a forge." },
        { label: "Ask her to teach you to hear a fold ring true", tone: "neutral", qi: 26, affection: 2, trust: 3, skillXp: { skill: "tempering", amount: 25 }, msg: "She rang her hammer on a stone a dozen ways until you could tell the clean note from the false." },
      ],
    },
    {
      id: "yanming_told_da",
      minAffection: 90,
      title: "What She Told Da",
      text: "Tomb-Sweeping Day, and incense smoke drifts up from the village graves below. Yan Ming sits on the ledge with ash still on her fingers. “Burned paper for Da this morning. Told him about you.” Her laugh is small and warm. “Said you hold a hammer like a scholar holds a sword. He'd have howled.” She looks at you and does not look away. “Then he'd have said, ‘That one. Keep that one, girl.’ So.” Softly: “I'm keeping you, {name}.”",
      choices: [
        { label: "Tell her you'd have liked to meet him", tone: "right", r: 2, qi: 28, affection: 3, trust: 3, msg: "She told you three of his worst jokes, laughing until she cried, and leaned on you through the rest." },
        { label: "Say you'll go and tell him yourself next year", tone: "demon", d: 2, qi: 26, affection: 6, msg: "She went red to the ears, called you a shameless Sovereign, and held your hand all the way down." },
        { label: "Light a stick of incense for him from the ridge", tone: "neutral", qi: 30, trust: 4, skillXp: { skill: "rites", amount: 25 }, msg: "The smoke rose straight up in the still air, and she said, loudly, that meant he approved." },
      ],
    },
  ],

  fengling: [
    {
      id: "fengling_knucklebones",
      minAffection: 15,
      look: "travel",
      title: "Lucky Knuckles",
      text: "At a tea stall where the ridge path meets the road, two porters are dicing on an upturned crate. Feng Ling watches one throw and snorts. “Loaded. Badly.” She fishes a pair of yellowed knucklebone dice from her belt. “First thing I ever stole. Eight years old, off a drunk sergeant. Weighted on the six.” She rolls them in her palm, grinning. “Won my first boots with these. Still won't play anyone fair. Fair's for people who can afford to lose.”",
      choices: [
        { label: "Challenge her to one honest game, for nothing", tone: "right", r: 1, qi: 18, trust: 4, msg: "She played one honest round, lost, and looked astonished that losing could feel so harmless." },
        { label: "Swap in her dice when the porters look away", tone: "demon", d: 2, qi: 22, affection: 5, msg: "The porters lost three rounds in a row to each other, and Feng Ling had to walk off to laugh." },
        { label: "Ask her how to spot a weighted die", tone: "neutral", qi: 20, affection: 2, trust: 2, stones: 25, msg: "She showed you the trick with a teacup, and you won back the price of the tea before you left." },
      ],
    },
    {
      id: "fengling_captain_rag",
      minAffection: 45,
      look: "summer",
      title: "Captain Rag",
      text: "Under a pine in a summer downpour, Feng Ling unbuckles her pauldron to wring it out, and something small drops into the needles. She snatches it up: a soldier doll of rags, no bigger than her thumb, faded red. “Captain Rag.” She glares at you. “Ma sewed him from a dead man's sash. Rode in my armour at my first banner. Every fight since.” She tucks him back. “Twelve banners, and he's the only officer who's never flinched. Tell a soul, pretty one, and you're on latrine duty.”",
      choices: [
        { label: "Salute Captain Rag with full honours", tone: "right", r: 2, qi: 20, affection: 2, trust: 4, msg: "She returned the salute on his behalf, gravely, and her eyes were bright in a way she blamed on the rain." },
        { label: "Demand to know whether you outrank him", tone: "demon", d: 2, qi: 22, affection: 5, msg: "“Not yet,” she said, grinning, and told you exactly what it would take, which you will not repeat." },
        { label: "Offer to restitch his frayed sash", tone: "neutral", qi: 22, affection: 3, trust: 2, msg: "Your stitches were neat, she admitted, and Captain Rag came out smarter than half her officers." },
      ],
    },
    {
      id: "fengling_girl_who_ran",
      minAffection: 75,
      title: "The Girl Who Ran",
      text: "Dusk on a bare shoulder of the ridge, and a herd girl below runs her goats home, glancing back over her shoulder. Feng Ling watches her all the way. “The night I took the first banner, a girl from the carts saw me do it. Little Que. Ten, maybe.” Her thumb works at a callus. “Saw the blood. Ran. I looked for her three years.” She says it flat, like a casualty count. “Never found her. I hope she's alive. I'm afraid she's still running from me.”",
      choices: [
        { label: "Offer to send riders along the old camp roads", tone: "right", r: 2, qi: 24, trust: 5, msg: "She said nothing for a long while, then gave you every detail she remembered, down to the girl's limp." },
        { label: "Tell her a girl who ran from that was wise", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She barked a surprised laugh and said she hoped the girl had grown up very wise and very far away." },
        { label: "Ask what she would say to the girl now", tone: "neutral", qi: 28, affection: 2, trust: 3, msg: "“That the captain's dead and the carts are free,” she said, and walked down the slope lighter." },
      ],
    },
    {
      id: "fengling_sabre_out_of_reach",
      minAffection: 90,
      look: "summer",
      title: "Sabre Out of Reach",
      text: "A warm summer night on the high ledge, crickets loud, and Feng Ling unbuckles her sabre and lays it on a rock three paces away. She looks at it a long time. “Since seventeen I've slept with a hand on a hilt. Every night. Tent, ditch, throne.” She lies back on her cloak, arms behind her head, hands empty. “Tonight I'm not reaching for it.” She turns her head. “You're between me and the sabre, pretty one. That's the point. Don't move.”",
      choices: [
        { label: "Keep watch between her and the sabre till dawn", tone: "right", r: 2, qi: 28, affection: 3, trust: 3, msg: "She slept with both hands open on her chest, and woke at dawn looking astonished to be rested." },
        { label: "Move the sabre further off and lie down beside her", tone: "demon", d: 2, qi: 26, affection: 6, msg: "She called it a siege tactic, laughed from the belly, and pulled you down by the collar." },
        { label: "Point out that the crickets will warn you both", tone: "neutral", qi: 30, trust: 4, skillXp: { skill: "meditation", amount: 25 }, msg: "She listened to the crickets a long while, said they were better sentries than hers, and slept." },
      ],
    },
  ],

  meiying: [
    {
      id: "meiying_persimmons",
      minAffection: 15,
      title: "Unripe Persimmons",
      text: "An abandoned farm on the ridge still keeps its persimmon tree, heavy with fruit still hard and pale. Mei Ying has one in her hand before you can warn her, and bites. Her whole face folds. “Every autumn, darling,” she says thickly. “Nine hundred autumns. I know they want frost first. I cannot wait.” She takes a second, defiant bite. “My mother said impatience would be the death of me. So far it has only ever been the death of my mouth.”",
      choices: [
        { label: "Find her a ripe one on the sunny side", tone: "right", r: 1, qi: 18, trust: 4, msg: "You found one soft persimmon on the sunward branch, and she ate it as reverently as a temple offering." },
        { label: "Steal her bitten one and finish it, unflinching", tone: "demon", d: 2, qi: 22, affection: 5, msg: "Your face betrayed you on the second chew, and she laughed until she had to sit on the farm wall." },
        { label: "Gather a basket to ripen on her windowsill", tone: "neutral", qi: 20, affection: 2, trust: 2, skillXp: { skill: "foraging", amount: 25 }, msg: "She lined them up on her sill like courtiers and checked them every morning, impatiently." },
      ],
    },
    {
      id: "meiying_crooked_tooth",
      minAffection: 45,
      title: "The Crooked Tooth",
      text: "Dawn by a stream, and Mei Ying is laughing at something you said, laughing properly, and she claps a sleeve over her mouth too late. You saw it: an eyetooth, very slightly crooked. She lowers the sleeve with enormous dignity. “My own face, darling, not a borrowed one. I shaped it myself at a hundred, and I got that tooth wrong.” She sighs. “Eight hundred years I've hidden it. Emperors never noticed. Ye Mo never noticed.” A glare. “You noticed.”",
      choices: [
        { label: "Tell her it's the best thing about her face", tone: "right", r: 2, qi: 20, trust: 5, msg: "She called you a terrible liar, then saw you were not lying, and went very quiet." },
        { label: "Make her laugh again, just to see it", tone: "demon", d: 2, qi: 22, affection: 5, msg: "It took you three tries, and on the third she forgot to raise her sleeve at all." },
        { label: "Ask why she never fixed it", tone: "neutral", qi: 22, affection: 2, trust: 3, msg: "“Because it's mine,” she said, surprised to hear herself, and left it bare for the rest of the walk." },
      ],
    },
    {
      id: "meiying_tails_slip",
      minAffection: 75,
      look: "festival",
      title: "When the Tails Slip",
      text: "Fireworks bloom over a village festival far below, and Mei Ying laughs at a clumsy rocket, delighted, and two of her eight false tails go out like blown candles. She turns white and has them back in a breath. “That is the danger, little villain.” Her voice is plain. “Fear, grief, rage: I can hold an illusion through anything. Happiness unpicks them. So I am never happy where anyone can see.” She looks at you. “Lately they slip all the time.”",
      choices: [
        { label: "Tell her she can be happy here; you'll keep watch", tone: "right", r: 2, qi: 24, trust: 5, msg: "She let the false tails go entirely for the rest of the fireworks, and laughed at every one." },
        { label: "Swear you'll make them slip every single day", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She called it a declaration of war on a fox's dignity, and leaned against you to watch it begin." },
        { label: "Ask which rocket was so funny", tone: "neutral", qi: 28, affection: 2, trust: 3, msg: "She pointed out a lopsided one and listed its failings in such detail that you both laughed." },
      ],
    },
    {
      id: "meiying_groomed_tail",
      minAffection: 90,
      look: "winter",
      title: "Her One True Tail",
      text: "Snow falls soft on a sheltered ledge, and Mei Ying sits close, her one real tail curled round her feet, burrs and pine needles caught in the russet fur. She looks at it, then at you. “Foxes groom each other, darling. Mates. Kits. No one else.” She does not flourish. “No one has touched it in two hundred years. I would bite anyone who tried.” Slowly she lays the tail across your knees. “Gently. And if you tell the ghost, I'll deny everything.”",
      choices: [
        { label: "Pick out every burr, slowly and gently", tone: "right", r: 2, qi: 28, affection: 3, trust: 3, msg: "By the time the snow stopped the tail was clean and glossy, and she had half fallen asleep against you." },
        { label: "Smooth it, then keep it in your lap after", tone: "demon", d: 2, qi: 26, affection: 6, msg: "When you finished she did not take it back, and the tail curled round your wrist and stayed." },
        { label: "Ask how her mother used to groom it", tone: "neutral", qi: 30, trust: 4, msg: "“Her fingers, a bone comb, and a great deal of scolding,” she said, and closed her eyes." },
      ],
    },
  ],

  shuyao: [
    {
      id: "shuyao_temple_goose",
      minAffection: 15,
      title: "The Temple Goose",
      text: "A farmhouse goose spots you from the stream below and comes up the slope at a hissing run. Shu Yao is behind your shoulder in an instant. “Forgive this one,” she whispers. “At nine, a goose at the temple fair bit her on the heel. She wept the whole festival.” The goose hisses at her, not at you. “Geese see ghosts. Four hundred years, and they still dislike her.” Gravely: “The feeling is entirely returned.”",
      choices: [
        { label: "Stand between her and the goose, very gallantly", tone: "right", r: 1, qi: 18, trust: 4, msg: "The goose retreated after a long stare, and she bowed to you as if you had held a city gate." },
        { label: "Hiss back at the goose until it flees", tone: "demon", d: 2, qi: 20, affection: 5, msg: "The goose fled honking, and her lips moved very slightly, which for Shu Yao was helpless laughter." },
        { label: "Toss it a crust and walk on briskly", tone: "neutral", qi: 22, affection: 2, trust: 2, msg: "The goose stayed for the crust, and she remarked that geese, like magistrates, could be bought." },
      ],
    },
    {
      id: "shuyao_left_hand",
      minAffection: 45,
      title: "The Left Hand",
      text: "In the ruined shrine on the ridge an old memorial board has nearly lost its name. Shu Yao takes out a brush to repaint it, and you notice she holds it in her left hand. She notices you noticing. “Mother bound this one's left hand behind her back for a year. A girl must write with the right.” She paints a careful stroke. “In death no one binds it.” Very quietly: “Every name in the lantern hall is left-handed. No one has ever asked.”",
      choices: [
        { label: "Hold the board steady while she paints", tone: "right", r: 2, qi: 20, trust: 5, skillXp: { skill: "rites", amount: 25 }, msg: "She painted the whole name without a tremor, and said the dead would not mind which hand." },
        { label: "Say you'll only read names in her left hand now", tone: "demon", d: 2, qi: 22, affection: 5, msg: "Her lantern flared silver, and she wrote your name in the dust, left-handed, before she could stop herself." },
        { label: "Try the stroke yourself, with your own left hand", tone: "neutral", qi: 22, affection: 2, trust: 3, msg: "Your stroke wobbled like a drunk heron, and she corrected your grip with cool, patient fingers." },
      ],
    },
    {
      id: "shuyao_unlit_lantern",
      minAffection: 75,
      title: "The Unlit Lantern",
      text: "Mist fills the hollow below the ridge, and Shu Yao walks so close her sleeve touches yours. “A lantern-keeper paints the name of anyone she loves. Early. So that she will be ready.” She does not look at you. “This one painted yours the first night you said good night to the dead.” Her fingers find your wrist. “She will never be ready. So it stands unlit on her shelf.” A whisper. “Her one fear is that some night she must light it.”",
      choices: [
        { label: "Promise it will stand unlit a very long time", tone: "right", r: 2, qi: 24, trust: 5, msg: "She accepted the promise with the old courtly bow, and you saw what it cost her to straighten again." },
        { label: "Swear you'll outlast every lantern in her hall", tone: "demon", d: 2, qi: 22, affection: 6, msg: "“That is a vow,” she whispered, “and she will hold you to it,” and did not let go of your wrist." },
        { label: "Ask what she painted on its other panels", tone: "neutral", qi: 28, affection: 2, trust: 3, msg: "“The things you said that she wished to keep,” she said, and would not tell you which." },
      ],
    },
    {
      id: "shuyao_a_yao",
      minAffection: 90,
      look: "winter",
      title: "Go Well, A-Yao",
      text: "Dusk on the high ledge, the last light leaving the snow, and Shu Yao folds her hands very formally. “At the door of the bridal sedan, Father set this one's veil straight and said, ‘Go well, A-Yao.’” A long pause. “No one has said it since. Four hundred years.” Her voice is barely there. “She would like the next to be you. Once. Here, at dusk, where the sun cannot see.” Her cool fingers rest on your sleeve. “If it please you, {name}.”",
      choices: [
        { label: "Say it once, softly, and nothing more", tone: "right", r: 2, qi: 28, affection: 3, trust: 3, msg: "She closed her eyes as if to keep the word, and opened them only when the first star came out." },
        { label: "Say it, and promise to say it every dusk", tone: "demon", d: 2, qi: 26, affection: 6, msg: "Her soul-lantern flared bright as noon, and she said, trembling, that she would hold you to every one." },
        { label: "Ask what her father was like", tone: "neutral", qi: 30, trust: 4, msg: "“Ink to the elbows and always singing,” she said, and for a moment you could almost see him." },
      ],
    },
  ],
};
