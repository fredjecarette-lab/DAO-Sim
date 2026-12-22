import type { WalkTidbit } from "../types";

export const TIDBITS_MORE: Record<string, WalkTidbit[]> = {
  yemo: [
    {
      id: "yemo_first_bite",
      minAffection: 15,
      look: "summer",
      title: "The First Bite",
      text: "At a summer stall below the ridge a pedlar sells candied hawthorn on sticks, and Ye Mo buys two with a coin worth his whole cart. Then she holds one out to you, quite naturally, and waits. You realise she is waiting for you to taste it first. She notices too, and frowns. “Old Pang was my taster for three hundred years. He took the first bite of everything I ate.” She studies the red fruit. “I have never once had the first bite of anything.”",
      choices: [
        { label: "Let her bite first", tone: "right", r: 2, qi: 18, trust: 4, msg: "She bit with enormous ceremony, got sugar on her chin, and declared the hawthorn a minor triumph." },
        { label: "Steal the first bite, grinning", tone: "demon", d: 2, qi: 20, affection: 5, msg: "High treason, she called it, then took her next bite from exactly where yours had been." },
        { label: "Ask after Old Pang", tone: "neutral", qi: 22, affection: 2, trust: 3, msg: "Buried under his old hawthorn stall, she said, and she still buys a stick there every year on the day he died." },
      ],
    },
    {
      id: "yemo_lantern_at_the_door",
      minAffection: 45,
      title: "A Lantern at the Door",
      text: "Dusk catches you in a pine wood on the ridge, where a woodcutter has left an unlit lantern on a hook. Ye Mo lights it with a flick of her nail before you can, and stands a while in its small glow. “Shu Yao lights one outside my door every night. Four hundred years.” The court has gone out of her voice. “Before her, I lit it myself, and told the court it was so assassins could see their way. The cage was very dark when they lowered it.”",
      choices: [
        { label: "Promise her a lamp, always", tone: "right", r: 2, qi: 20, trust: 5, msg: "She called it a promise for children, then asked, quite seriously, whether you meant it." },
        { label: "Blow it out, step close", tone: "demon", d: 2, qi: 22, affection: 5, msg: "For a long breath she did not move; then she laughed low and called you the only assassin she had ever invited." },
        { label: "Carry the lantern down for her", tone: "neutral", qi: 24, affection: 3, trust: 2, msg: "You carried it to the foot of the ridge, and she walked on its lit side the whole way." },
      ],
    },
    {
      id: "yemo_the_emperors_face",
      minAffection: 75,
      title: "The Emperor's Face",
      text: "A ruined watchtower stands on the eastern spur, rusted chains still hanging from its gate. Ye Mo swirls her wine and looks at them. “The emperor I replaced was not born cruel, the old maids said. He was born bored, and cruelty was the only thing that still surprised him.” She tilts her cup and looks at her face in the wine, as if checking it. “Every few centuries I look in a mirror for his face. Twelve hundred years, villain. I am very bored. It is the only thing about me that frightens me.”",
      choices: [
        { label: "“You’re never bored with me”", tone: "right", r: 2, qi: 24, trust: 5, msg: "She weighed it as she would a minister’s oath, found it true, and let her hand fall from her cheek." },
        { label: "Vow to keep surprising her", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She scored a mark on her ivory tablet then and there, and refused, as ever, to say what it was for." },
        { label: "Tear the old chains down", tone: "neutral", qi: 26, affection: 2, trust: 3, skillXp: { skill: "might", amount: 30 }, msg: "The rusted iron came down in a cloud of red dust, and she watched it fall without a word." },
      ],
    },
    {
      id: "yemo_a_dance_not_for_sale",
      minAffection: 90,
      look: "festival",
      title: "A Dance Not for Sale",
      text: "Moonlight lies flat and silver on a high meadow, and Ye Mo steps out of her jewelled slippers into the grass. “In the cage they taught us one dance. For the emperor, or for whoever bought us.” She lifts her arms, and the old steps come back slow and exact, obsidian silk turning in the light. Then she stops in the middle of a turn. “Twelve hundred years, and I have never danced it for anyone who was not buying.” She looks at you. “Do not pay me. Just watch.”",
      choices: [
        { label: "Watch in silence to the end", tone: "right", r: 2, qi: 26, trust: 4, affection: 4, msg: "She danced it whole for the first time in twelve centuries, then came to sit against your shoulder." },
        { label: "Take her hand, dance the rest", tone: "demon", d: 2, qi: 24, affection: 6, msg: "The dance had no second part, so she invented one on the spot, and kept your hand long after." },
        { label: "Keep her slippers from the dew", tone: "neutral", qi: 30, affection: 3, trust: 3, skillXp: { skill: "rites", amount: 30 }, msg: "She finished barefoot and wet to the ankle, and laughed when you handed back two perfectly dry slippers." },
      ],
    },
  ],

  shenyi: [
    {
      id: "shenyi_the_twenty_sixth_rite",
      minAffection: 15,
      look: "summer",
      title: "The Twenty-Sixth Rite",
      text: "A herd boy on the summer slope whistles his goats home, shrill and cheerful. Shen Yi watches him with grave interest. “Whistling was forbidden at the Pavilion. The twenty-sixth rite: it calls the wind spirits and offends the cranes.” She purses her lips, tries, and produces only breath. She tries again, harder. Nothing. “This one has mastered the Nine Heavens Sword in all its forms, Sect Master.” Another failed attempt. “It is very unjust that a goat-boy should be better at something.”",
      choices: [
        { label: "Teach her to shape the note", tone: "right", r: 1, qi: 18, trust: 4, msg: "By the summit she managed one thin, startled note, and bowed to you as to a master of the art." },
        { label: "Whistle whenever she looks away", tone: "demon", d: 1, qi: 20, affection: 4, msg: "Scandalised for half a li, she struck back at last with one triumphant, entirely accidental whistle." },
        { label: "Hire the herd boy as tutor", tone: "neutral", qi: 20, affection: 2, trust: 2, skillXp: { skill: "meditation", amount: 25 }, msg: "The boy taught her breath by breath, and she paid him a formal bow and a copper." },
      ],
    },
    {
      id: "shenyi_a_borrowed_birthday",
      minAffection: 45,
      title: "A Borrowed Birthday",
      text: "Meltwater runs loud in every gully, and the first green shows through the snow. Shen Yi stops by a stream to look at it. “Foundlings have no birthdays. At seven this one chose one in secret: the day the ice breaks on the Pavilion cistern.” Her voice is careful. “Every year she has kept it with one rice ball, eaten alone, behind the bell tower.” A pause. “It was nine days ago. This one ate it by the Mountain Gate. You were asleep.”",
      choices: [
        { label: "“Never alone again”", tone: "right", r: 2, qi: 22, trust: 5, msg: "A promise that size required a rite, she said, and began drafting one on the spot." },
        { label: "Decree today her birthday", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She objected that it was nine days wrong, then accepted every congratulation you could think of." },
        { label: "Buy rice balls for two", tone: "neutral", qi: 24, affection: 3, trust: 2, skillXp: { skill: "cooking", amount: 25 }, msg: "You ate them on the stream bank, and she judged yours slightly better made than her own." },
      ],
    },
    {
      id: "shenyi_without_a_hand",
      minAffection: 75,
      title: "Without a Hand",
      text: "In a village below the ridge a smith is quenching a new blade, and Shen Yi stops at the hiss of the steam. She watches him lay it on the anvil to cool. “A sword has no conscience, Sect Master. It is only as just as the hand that holds it.” Her own hand rests on her hilt. “For nineteen years this one was a sword. She is afraid she has not stopped being one. That she is only waiting, very politely, for a new hand.”",
      choices: [
        { label: "“You judged the Tribunal yourself”", tone: "right", r: 3, qi: 26, trust: 5, msg: "She turned the words over for a long while, then took her hand from the hilt of her own accord." },
        { label: "Claim her sword hand", tone: "demon", d: 2, qi: 24, affection: 6, msg: "She looked at your fingers round hers and said, very quietly, that this one would decide what that meant." },
        { label: "Ask the smith what blades need", tone: "neutral", qi: 28, affection: 2, trust: 3, skillXp: { skill: "forging", amount: 30 }, msg: "A good temper, the smith said, and a scabbard to rest in. She wrote down both answers." },
      ],
    },
    {
      id: "shenyi_barefoot_in_the_grass",
      minAffection: 90,
      look: "summer",
      title: "Barefoot in the Grass",
      text: "Evening cools a summer meadow on the ridge, and Shen Yi kneels, unlaces her boots and sets them side by side, very neatly. “The foundlings were never permitted bare feet. The foot is the root of the stance.” She steps into the cool grass and stands quite still, eyes closed. Then she takes a folded leaf from her sleeve. “This one keeps a list of things no rite allows. This is the fourth.” She shows it to you, her thumb pressed hard over the last line.",
      choices: [
        { label: "Kick off your boots too", tone: "right", r: 2, qi: 26, trust: 4, affection: 3, msg: "You crossed the meadow barefoot together, and she laughed aloud at the cold dew." },
        { label: "Lift her thumb and read it", tone: "demon", d: 2, qi: 24, affection: 6, msg: "She let you read the last line, went scarlet to the ears, and did not ask you to forget it." },
        { label: "Ask for the first three", tone: "neutral", qi: 30, affection: 3, trust: 3, msg: "Sleeping past the dawn bell, eating with her fingers and shouting from a summit, she said; you had been there for the third." },
      ],
    },
  ],

  qingmo: [
    {
      id: "qingmo_the_crooked_signpost",
      minAffection: 15,
      look: "travel",
      title: "The Crooked Signpost",
      text: "Where two paths meet on the ridge, a village carpenter has nailed up a signpost, and one character on it is wrong. Qing Mo stops as if struck. From her sleeve she produces a small knife and, with great delicacy, begins to correct it. “My mother paid me a copper for every error I found in the household accounts. I was a very wealthy child.” A neat shaving falls. “Strictly speaking, this is vandalism. Strictly speaking, so was the original.”",
      choices: [
        { label: "Hold the post steady", tone: "right", r: 1, qi: 18, trust: 4, msg: "Her correction was invisible unless you knew where to look, which, she said, was the whole art." },
        { label: "Charge her a copper per error", tone: "demon", d: 2, qi: 20, affection: 5, msg: "You found three by the summit; she disputed two and paid the third with a coin from a dead dynasty." },
        { label: "Carve the village name properly", tone: "neutral", qi: 16, affection: 2, trust: 2, skillXp: { skill: "scribing", amount: 30 }, msg: "She inspected your carving at length and pronounced it legible, which from her was a garland." },
      ],
    },
    {
      id: "qingmo_ink_under_the_nails",
      minAffection: 45,
      title: "Ink Under the Nails",
      text: "A spring runs icy over white stones, and Qing Mo kneels to wash her hands, as she does on every walk. She scrubs her fingertips with sand until they redden. The grey beneath her nails does not move. “Star-dust ink. It never comes out.” She holds them up to the light. “Every correction I ever wrote is in these fingers. Some nights I count them, and I cannot count that high.” She dries her hands on her sleeve. “Some at court call me ink-fingered. They have no idea.”",
      choices: [
        { label: "Warm her hands in yours", tone: "right", r: 2, qi: 22, trust: 5, msg: "She let you, and remarked after a long silence that the record had nothing to say about warmth." },
        { label: "“I’d know those fingers anywhere”", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She stared, laughed despite herself, and later drew a small grey lotus on your wrist." },
        { label: "Debate solvents for star-dust ink", tone: "neutral", qi: 26, affection: 2, trust: 3, skillXp: { skill: "alchemy", amount: 30 }, msg: "She described the grinding of star-dust in exact detail, and the two of you argued solvents all the way to the summit." },
      ],
    },
    {
      id: "qingmo_the_echo_valley",
      minAffection: 75,
      title: "The Echo Valley",
      text: "The trail skirts a narrow valley where every sound comes back twice. Qing Mo stands at its lip, reed pen idle in her fingers, before she speaks. “I am the only one who remembers Qing Yan. I have her name, her face, the way she skipped stones.” Her voice is level. “Her voice is going. I noticed it last winter. The record keeps names, never voices.” She draws a breath and calls her sister's name into the valley. It comes back twice, in her own voice.",
      choices: [
        { label: "Ask how Qing Yan laughed", tone: "right", r: 2, qi: 26, trust: 5, msg: "She described the laugh so exactly that, on the valley’s lip, you both very nearly heard it." },
        { label: "Call the name with her", tone: "demon", d: 2, qi: 24, affection: 6, msg: "The valley gave it back in both your voices, and she held your sleeve until the echo died." },
        { label: "Have her write the voice down", tone: "neutral", qi: 30, affection: 3, trust: 3, skillXp: { skill: "scribing", amount: 35 }, msg: "She filled four pages by the summit, and said it was the hardest entry she had ever made." },
      ],
    },
    {
      id: "qingmo_without_footnotes",
      minAffection: 90,
      title: "Without Footnotes",
      text: "Blossom falls like slow rain on a spring ledge, and Qing Mo unfolds a single page with hands that are not quite steady. “For two months I have tried to write one sentence about you without a qualification in it. I have failed forty-one times.” The sentence is three words long, and eleven footnotes run beneath it. She tears the footnotes away, very carefully, and reads you what is left. Then she folds the page small. “Strictly speaking,” she says, and cannot finish.",
      choices: [
        { label: "Ask nothing more; take her hand", tone: "right", r: 2, qi: 30, trust: 4, affection: 4, msg: "She let the silence stand unannotated, which she later called the bravest thing she had ever written." },
        { label: "“Read me the footnotes too”", tone: "demon", d: 2, qi: 26, affection: 6, msg: "She read all eleven, blushing harder at each, and the last was only your name." },
        { label: "File it as a primary source", tone: "neutral", qi: 28, affection: 3, trust: 3, msg: "Primary sources are never wrong, she said, and tucked the page inside her robe, against her heart." },
      ],
    },
  ],

  huaqing: [
    {
      id: "huaqing_the_grooms_dice",
      minAffection: 15,
      look: "travel",
      title: "The Grooms' Dice",
      text: "At a wayside shrine two porters are dicing on a flat stone, and Empress Hua Qing stops to watch, then sits down and asks to play. She wins eleven throws in a row. “My father's grooms taught me, before the crown. They cheated, so I learned how.” She pushes the porters' coppers back to them, all but one. “That one I keep. Never return all of a man's money, villain. He will think you pitied him, and he will be right.”",
      choices: [
        { label: "Repay the porters, discreetly", tone: "right", r: 1, qi: 18, trust: 4, msg: "She saw you do it, of course, and said nothing, which at her court means approval." },
        { label: "Dice her, stakes named later", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She won, and named her stakes at once: you would pour her wine at the next state banquet." },
        { label: "Learn how the grooms cheated", tone: "neutral", qi: 20, affection: 2, trust: 3, stones: 25, msg: "She taught you two tricks and forbade a third, and you won the porters' tea money back with them." },
      ],
    },
    {
      id: "huaqing_a_poem_on_the_wall",
      minAffection: 45,
      title: "A Poem on the Wall",
      text: "Rain drives you into a teahouse on the pass, and on its smoky wall someone has painted a short poem about osmanthus wine and a lazy moon. Empress Hua Qing reads it, sets down her cup and says, perfectly flat, that it is a bad poem. “I wrote it. Two thousand years ago, under another name: the Hermit of the Lower Terrace.” She regards it with grim affection. “There are nineteen more, all worse. If you find them, villain, I shall deny each one personally.”",
      choices: [
        { label: "“The moon is patient, not lazy”", tone: "right", r: 2, qi: 20, trust: 5, msg: "She considered your reading at length and called it wrong, and better than what she had meant." },
        { label: "Recite it to the teahouse", tone: "demon", d: 2, qi: 22, affection: 5, msg: "The teahouse cheered the hermit, and the Empress applauded too, with an air of great and terrible patience." },
        { label: "Try to buy the wall", tone: "neutral", qi: 24, affection: 3, trust: 2, skillXp: { skill: "scribing", amount: 25 }, msg: "The owner would not sell, so you copied it out instead, and she corrected two of her own lines." },
      ],
    },
    {
      id: "huaqing_the_fallen_pine",
      minAffection: 75,
      look: "winter",
      title: "The Fallen Pine",
      text: "A great pine has come down across the winter trail, roots and all, though no storm touched it. Empress Hua Qing stands looking at it. “Old trees do that. They are not felled. One morning they simply stop holding on.” She does not step over it. “Three thousand years I have feared one thing, villain. Not Cang. Not poison. That one morning I shall want to set the crown down, and it will be Heaven's wish and not mine, and I shall not know the difference.”",
      choices: [
        { label: "“I’ll tell you the difference”", tone: "right", r: 3, qi: 28, trust: 5, msg: "She looked at you a long while and called it the only counsel she had ever accepted without amendment." },
        { label: "“I’d take it from Heaven first”", tone: "demon", d: 2, qi: 26, affection: 6, msg: "Treason against two thrones at once, she said, and walked beside you as though it pleased her." },
        { label: "Saw the trunk off the trail", tone: "neutral", qi: 30, affection: 2, trust: 3, skillXp: { skill: "logging", amount: 30 }, msg: "She took the far end of the saw unasked, and did not once admit to being tired." },
      ],
    },
    {
      id: "huaqing_she_slept",
      minAffection: 90,
      title: "She Slept",
      text: "An autumn afternoon lies warm on the resting stone above the cloud-sea, and Empress Hua Qing sits beside you to wait for the light to turn. You talk of nothing. Some time later you notice she has stopped answering. She is asleep against your shoulder, her hand still curled round her plain cup. When she wakes, the shadows have moved a long way. She does not move away. “In three thousand years I have not slept where anyone could see me.” A pause. “Do not mention it. Simply remember it.”",
      choices: [
        { label: "“I was glad to keep watch”", tone: "right", r: 2, qi: 30, trust: 4, affection: 4, msg: "Guards keep watch, she said, and you were something else; she did not say what." },
        { label: "“You snore like an empress”", tone: "demon", d: 2, qi: 26, affection: 6, msg: "She promised to have you executed, and laid her head back on your shoulder to consider how." },
        { label: "Refill her cup, let time pass", tone: "neutral", qi: 32, affection: 3, trust: 3, skillXp: { skill: "meditation", amount: 30 }, msg: "She drank it slowly, still against your shoulder, until the cloud-sea below went red." },
      ],
    },
  ],

  xinglan: [
    {
      id: "xinglan_clouds_undrafted",
      minAffection: 15,
      look: "summer",
      title: "Clouds Undrafted",
      text: "Without warning Saintess Xing Lan lies down in the warm summer grass beside the trail and looks up. “Heaven never drafts clouds. There are too many, and they're too silly.” She points. “That is a pig. As a girl I named them from the Court's observatory roof, and Mo Qing said I was wasting starlight on vapour.” She shades her eyes. “He was wrong. Clouds are the only thing in the sky I can't read ahead. I like them for it.”",
      choices: [
        { label: "Lie down and name the next", tone: "right", r: 1, qi: 18, trust: 4, msg: "You named a heron, she named a teapot, and neither of you would concede the point." },
        { label: "“That pig looks like Mo Qing”", tone: "demon", d: 2, qi: 20, affection: 5, msg: "Her laugh came so suddenly it frightened a lark, and she refused to look at that cloud again." },
        { label: "Watch the clouds in silence", tone: "neutral", qi: 24, affection: 2, trust: 2, skillXp: { skill: "meditation", amount: 25 }, msg: "The clouds went by unread, and at last she said it was the best page of the day." },
      ],
    },
    {
      id: "xinglan_a_single_grey_hair",
      minAffection: 45,
      look: "travel",
      title: "A Single Grey Hair",
      text: "In a village on the lower slope an old woman sits on her doorstep, combing out long grey hair in the sun. Xing Lan slows to watch. “My hair hasn't grown a finger's width since I was twenty-two. I cut a lock once, at the Court, to see.” She touches the end of her braid. “It was back the next morning, exactly as long.” Her voice is light. Her eyes are not. “Five hundred years. I should like one grey hair. Just one. Earned.”",
      choices: [
        { label: "Promise to watch for it daily", tone: "right", r: 2, qi: 22, trust: 5, msg: "A ridiculous vigil, she called it, then asked whether you would know a grey hair from a pale one." },
        { label: "Age her by argument", tone: "demon", d: 2, qi: 20, affection: 5, msg: "The most presumptuous promise yet, she said, and started the first argument at once." },
        { label: "Ask the old woman’s secret", tone: "neutral", qi: 26, affection: 2, trust: 3, msg: "Seven children and a husband who sang, the old woman said, and Xing Lan thanked her as for a prophecy." },
      ],
    },
    {
      id: "xinglan_her_own_last_line",
      minAffection: 75,
      title: "Her Own Last Line",
      text: "Night wind moves through the pines on the ridge-top, and the stars are very bright. Xing Lan looks up at them, then away. “Everyone thinks I know how everything ends. At fourteen I found my own page. I read until the last line came in sight, and closed it.” She folds her arms tight. “Five hundred years, and I have never opened it again.” Her voice is quiet and steady. “I know how everything ends but me. It's the only page I'm afraid of.”",
      choices: [
        { label: "“I’ll never ask what it says”", tone: "right", r: 2, qi: 26, trust: 5, msg: "You were the first not to ask, she said, and breathed out as if she had held it for centuries." },
        { label: "“I’ll write your last line”", tone: "demon", d: 2, qi: 24, affection: 6, msg: "Heaven would object, she said, and she found she did not care; she took your arm against the wind." },
        { label: "Name the stars with no page", tone: "neutral", qi: 30, affection: 3, trust: 3, msg: "You named seven wrongly on purpose, and she corrected each, and stopped looking afraid by the fifth." },
      ],
    },
    {
      id: "xinglan_the_first_dream",
      minAffection: 90,
      look: "winter",
      title: "The First Dream",
      text: "Snow lies new and unmarked on the ridge at dawn, and Xing Lan walks beside you without reciting the day's draft. At the first pine she stops. “I don't dream. The Script doesn't draft dreams, and I gave mine up at six.” She looks at the snow, not at you. “Last night I dreamed. It was very dull. You were peeling an orange, badly, and talking about the weather.” Her breath clouds. “I woke up and wept, {name}. I didn't know why. I think I know now.”",
      choices: [
        { label: "Promise a hundred dull mornings", tone: "right", r: 2, qi: 30, trust: 4, affection: 4, msg: "She called a hundred an unambitious number and amended it, with your agreement, to all of them." },
        { label: "“Dream of me again tonight”", tone: "demon", d: 2, qi: 26, affection: 6, msg: "She went pink to the ears and said she could not foresee it, which, she admitted, was the point." },
        { label: "Talk about the weather, badly", tone: "neutral", qi: 32, affection: 3, trust: 3, msg: "You discussed the snow with great tedium, and she laughed until she had to lean on the pine." },
      ],
    },
  ],

  chiyue: [
    {
      id: "chiyue_the_market_women",
      minAffection: 15,
      look: "travel",
      title: "The Market Women",
      text: "On market day in a village below the ridge, Matriarch Chi Yue sets her heart on a speckled hen and haggles for it. She loses. The hen's owner, a tiny woman with three teeth, argues her up to twice the asking price. Chi Yue pays, delighted, and carries the hen off under one scarlet sleeve. “Thirty thousand years, boy. I've beaten three Immortal Monarchs.” The hen pecks her. “I've never once beaten a market woman. I hope I never do.”",
      choices: [
        { label: "Help her name the hen", tone: "right", r: 1, qi: 18, trust: 4, msg: "She named it Fourth Monarch and swore it would roost on the arm of her scarlet throne." },
        { label: "Haggle the hen back at profit", tone: "demon", d: 2, qi: 22, affection: 5, msg: "You lost too, spectacularly, and she laughed so hard the hen escaped into a turnip field." },
        { label: "Carry the hen for her", tone: "neutral", qi: 20, affection: 2, trust: 2, skillXp: { skill: "farming", amount: 25 }, msg: "The hen rode your arm all the way up, and Chi Yue saluted it at every turn of the trail." },
      ],
    },
    {
      id: "chiyue_the_ford",
      minAffection: 45,
      title: "The Ford",
      text: "Spring melt has swollen the stream at the ford, and Chi Yue stops on the bank, which she never does. She regards the brown water as she regards Heaven: with open contempt and no intention of touching it. “I can't swim, boy.” She says it as another woman might confess a murder. “I went into a river at seven and came out by my hair, in a fisherman's fist. I bit him.” Her eyes go faintly crimson. “Thirty thousand years. I fly over water. I never learned.”",
      choices: [
        { label: "Offer lessons in a calm pool", tone: "right", r: 2, qi: 24, trust: 5, msg: "She said she would consider it, and in the end named a day, which she had never once done for Heaven." },
        { label: "Carry her across, no arguing", tone: "demon", d: 2, qi: 26, affection: 5, msg: "She objected the whole way across and did not loosen her arms from your neck until the far bank." },
        { label: "Lay stepping stones for her", tone: "neutral", qi: 22, affection: 2, trust: 3, skillXp: { skill: "mining", amount: 30 }, msg: "She crossed without wetting a hem, and called it the finest bridge ever built against a river." },
      ],
    },
    {
      id: "chiyue_after_the_climb",
      minAffection: 75,
      look: "battle",
      title: "After the Climb",
      text: "A red moon lifts over the eastern ridge, and Chi Yue sits on a boulder with her chin in her hand, watching it climb. “Thirty thousand years I've been climbing, boy. Toward Heaven, toward whoever wrote that first page.” She is quiet a while. “Do you know what frightens me? Not losing. Winning. If the sky came down tomorrow, I'd have nothing to do with my mornings.” She laughs, short. “A goat-girl with no mountain. Imagine it.”",
      choices: [
        { label: "Promise her mornings worth having", tone: "right", r: 2, qi: 28, trust: 5, msg: "A reckless promise to a woman with thirty thousand years of mornings, she said, and accepted it." },
        { label: "“I’ll find you a higher mountain”", tone: "demon", d: 2, qi: 26, affection: 6, msg: "She grinned like a girl at the red moon, and asked which one you had in mind." },
        { label: "Ask about her goat-girl mornings", tone: "neutral", qi: 30, affection: 3, trust: 3, skillXp: { skill: "vitality", amount: 30 }, msg: "Goats, she said, and milk, and sleeping in the sun, and she looked as though she missed them." },
      ],
    },
    {
      id: "chiyue_look_back",
      minAffection: 90,
      title: "Look Back",
      text: "At the top of the trail, where it falls away toward Cloudpeak, Chi Yue stops you with a hand on your sleeve. “Ten thousand years ago you refused me, very politely, and bowed, and walked away along the rim.” Her voice is unhurried and very low. “I watched you all the way. You never once looked back.” She lets go. “Walk down ten paces, boy. Then turn round.” You do. She is standing exactly where you left her, smiling as you have never seen her smile.",
      choices: [
        { label: "Walk back and take her hand", tone: "right", r: 2, qi: 30, trust: 4, affection: 4, msg: "She held on as if ten thousand years were nothing, and said that was the answer she had wanted then." },
        { label: "“I’ll never walk away again”", tone: "demon", d: 3, qi: 28, affection: 6, msg: "Her eyes burned crimson and delighted; she would hold you to it, she said, past the end of the world." },
        { label: "Bow, exactly as you did then", tone: "neutral", qi: 32, affection: 3, trust: 3, msg: "She bowed back for the first time in thirty thousand years, and laughed at herself all the way down." },
      ],
    },
  ],
};
