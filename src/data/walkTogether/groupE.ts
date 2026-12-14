import type { RoadMilestone } from "./types";

export const TOGETHER: Record<string, RoadMilestone[]> = {
  meiying: [
    {
      li: 100,
      title: "The Theft Game",
      text: "It began on your third walk and has not missed one since. Somewhere between the Mountain Gate and the first pines, Mei Ying lifts something off you: a copper, your jade seal, once the knot of your sash, which took some explaining at the gate. Your part is to name what is gone before you reach the ridge-top shrine. Hers is to pretend she is not waiting for it. Today you sit down on the shrine step and name it before she has even arranged her tails: the little ivory brush from your left sleeve. She stares at you, then drops it into your palm, delighted and furious at once. “A hundred li, darling liar, and you have not lost once. Do you know how humiliating that is for a fox?” Her real tail flicks against your knee. “Don't you dare start losing. I would know you were doing it on purpose.”",
      choices: [
        { label: "Give the brush back to her, as a gift this time", tone: "right", r: 2, qi: 30, affection: 5, msg: "She tucked the brush into her hair and insisted it was stolen all the same, which you allowed." },
        { label: "Steal her hairpin while she is gloating", tone: "demon", d: 2, qi: 35, affection: 6, msg: "Her hair came tumbling down, and she laughed so hard that every one of her false tails flickered." },
        { label: "Remind her that the loser pours the tea", tone: "neutral", qi: 30, trust: 4, stones: 40, msg: "She poured with enormous ceremony, and a tiny illusion of herself bowed beside each cup." },
      ],
    },
    {
      li: 300,
      title: "The Fox's Larder",
      text: "Halfway along the ridge a lightning-split pine leans over a hollow full of dry needles, and Mei Ying always stops there. You took it for vanity until today. She kneels, sweeps the needles aside and shows you what lies beneath: a skipping stone, a snapped bowstring, a pine cone you once threw at her, a strand of your sash. Everything from your walks, kept like treasure. “The Treasury of the Nine-Tails,” she announces with a flourish, and then, quite plainly, it is only a larder. Foxes bury what they mean to come back for. She turns the pine cone over in her fingers and does not look up. “In nine hundred years I have buried a great many things, little villain, and never once come back for any of them. I always left before I could be found. This is the first cache I have ever opened twice.” She covers it again, very carefully.",
      choices: [
        { label: "Bury something of your own among her treasures", tone: "right", r: 2, qi: 35, affection: 3, trust: 5, msg: "You laid your old travelling seal among her things, and she patted the needles flat over it with great care." },
        { label: "Tell her you would find her wherever she hid", tone: "demon", d: 2, qi: 40, affection: 7, msg: "She called it a threat, then decided it was the nicest threat anyone had made her in centuries." },
        { label: "Suggest a drier hiding place, out of the rain", tone: "neutral", qi: 35, trust: 5, skillXp: { skill: "foraging", amount: 40 }, msg: "You moved the cache beneath a dry overhang together, arguing about drainage like a pair of old misers." },
      ],
    },
    {
      li: 1000,
      title: "A Mirror That Cannot Lie",
      text: "At the end of a thousand li you sit on the shrine step where the theft game always ends, and Mei Ying does not steal anything. She sits close, chin on her knees, and for once there is no flourish in her. “Did you notice, darling? A thousand li, and I have not cast a single illusion at you. Not one.” Of course you noticed. She draws a small bronze mirror from her sleeve, its rim worn smooth by a fox's paws. It came out of the burning warren with her, she says, the only thing she carried. A fox-clan mirror that shows true faces and nothing else, which is why she has not looked into it since the fire: it shows a fox with one tail. She presses it into your hands. “Keep it. You already see what it sees. You may as well have the proof.”",
      choices: [
        { label: "Vow to keep it safe and never turn it on her", tone: "right", r: 3, qi: 45, affection: 4, trust: 7, msg: "She laughed, a little unsteadily, and said it was the first vow made to her that she entirely believed." },
        { label: "Hold it up so it shows the two of you together", tone: "demon", d: 2, qi: 45, affection: 8, msg: "In the bronze sat a man and a russet fox with a single tail, side by side, and she did not look away." },
        { label: "Ask what it showed the last time she looked", tone: "neutral", qi: 40, affection: 3, trust: 6, msg: "She said a frightened fox with one tail, and that she might look again someday, if you were holding it." },
      ],
      keepsake: { name: "The Honest Mirror", desc: "A small bronze mirror of the Nine-Tails clan, the one thing Mei Ying carried out of the burning warren. It shows only true faces, so she never looks into it. She gave it to the man who sees her." },
    },
  ],

  shuyao: [
    {
      li: 100,
      title: "Seven Names on the Road",
      text: "There are seven graves on the ridge road, if you know where to look: a carter under the cairn by the spring, two sisters beneath the leaning pine, a monk whose stone has sunk to its shoulders. Shu Yao knows them all. On your first walk she stopped at each and said its name aloud, softly, as one greets a neighbour. By the tenth walk you were carrying the incense. By the thirtieth you had learned to answer each name with the old Abyss reply, and peace to you. Today, at the carter's cairn, she stops and waits, and does not speak. It takes you a moment to understand. You say all seven, in order, and she walks beside you with her veil lowered. “Names spoken aloud are the only lanterns the dead can see by,” she says at the last stone. “If it please you, now there are two of us lighting them.”",
      choices: [
        { label: "Ask her to teach you the names of another road", tone: "right", r: 2, qi: 30, trust: 5, msg: "She promised gravely to teach you the river road next, which held a great many names and a well-loved dog." },
        { label: "Promise to say her name aloud every day", tone: "demon", d: 2, qi: 35, affection: 6, msg: "Her lantern flared silver, and she called it a dreadfully forward promise and bowed so low her veil touched the road." },
        { label: "Clear the weeds from the carter's sunken stone", tone: "neutral", qi: 30, trust: 4, skillXp: { skill: "rites", amount: 40 }, msg: "You cleared the stone while she held the incense, and she judged your work very nearly respectable." },
      ],
    },
    {
      li: 300,
      title: "Being Waited For",
      text: "Where the ridge path crosses a gully, an old stone bridge has lost its middle span, and a single plank lies across the gap. Shu Yao could drift over it. She never does. Every walk she stops on the plank and stands there in the wind, and you wait for her at the far end. Today she tells you why. “For four hundred years this one counted. Hours at the altar, then lanterns, then the dead.” Her veil stirs. “On this plank she counts nothing. You wait, and for once she is not the one waiting.” She names it, very formally, the Bridge of Being Waited For. Then, so quietly you almost miss it, she gives you the truth she keeps for the road: she cannot remember the sound of her own heartbeat, and has never told anyone that she misses it.",
      choices: [
        { label: "Wait at the far end for as long as she likes", tone: "right", r: 2, qi: 35, trust: 6, msg: "She stood on the plank until the shadows turned, and bowed to you deeply when she stepped across." },
        { label: "Lay her fingers on your pulse to lend her one", tone: "demon", d: 2, qi: 40, affection: 7, msg: "She held your wrist the length of the bridge, counting under her breath, and did not let go." },
        { label: "Lay a second plank beside hers to mend it", tone: "neutral", qi: 35, affection: 3, trust: 4, skillXp: { skill: "logging", amount: 40 }, msg: "She said gravely that your second plank had ruined the bridge's whole character, and stood on it anyway." },
      ],
    },
    {
      li: 1000,
      title: "A Lantern for the Living",
      text: "At the end of a thousand li Shu Yao asks you to stop by the carter's cairn, where the road's seven names begin. From her sleeve she takes a lantern no bigger than your two hands, folded from mulberry paper the way her father taught her. Its panels are cut so finely that the light shows pictures: the cairn, the leaning pine, the plank over the gully, two small figures walking. She has been cutting it for a season, she admits, a panel after each walk. “This one has made lanterns for the dead for four hundred years.” She lights it with a breath of soul-fire and sets it in your palm, and her cool fingers stay a moment on yours. “This is the first she has made for someone who will carry it home.”",
      choices: [
        { label: "Hang it at your door and light it every night", tone: "right", r: 2, qi: 45, affection: 4, trust: 7, msg: "She said the fox would be jealous, and seemed, for a ghost, extremely pleased about it." },
        { label: "Swear no other hand will ever carry it", tone: "demon", d: 2, qi: 45, affection: 8, msg: "She went very still, as she does when moved, and said she had cut it for one hand only." },
        { label: "Ask her to teach you to name its paper by rain", tone: "neutral", qi: 40, trust: 6, skillXp: { skill: "scribing", amount: 50 }, msg: "She promised the lesson for the next wet evening, and reminded you that mulberry sounds like sparrows." },
      ],
      keepsake: { name: "The Road Lantern", desc: "A hand-sized lantern of mulberry paper, folded in her father's way, its panels cut with the cairns, the plank bridge and two walkers. The first lantern Shu Yao has made in four centuries for someone living." },
    },
  ],

  yemo: [
    {
      li: 100,
      title: "An Audience on the Ridge",
      text: "Empress Ye Mo carries her own wine on the Spirit Walk. No servant, no taster, a plain gourd at her hip that would scandalise the whole Abyss. At the flat grey rock halfway up the ridge she sits as if it were the obsidian throne, and holds an audience with a court of one. The rule, which she made on your second walk, is that you must petition her for something absurd. You have asked her to pardon a crow, to tax the wind and, today, to ennoble a beetle crossing the rock. She studies it with the gravity she gives to ministers. “Twelve centuries the Abyss has petitioned us for heads, gold and husbands. You are the only petitioner who ever asked us to raise a beetle.” She waves a gilded nail. “Granted. Marquis of the Third Stone. We shall expect him at court.”",
      choices: [
        { label: "Petition her for a day off from ruling", tone: "right", r: 2, qi: 30, affection: 3, trust: 5, msg: "She considered it gravely and granted half a day, provided you spent the whole of it walking." },
        { label: "Petition for her throne, and sit on the rock", tone: "demon", d: 2, qi: 35, affection: 6, msg: "She laughed, low and genuine, and let you keep the rock until the wine was finished." },
        { label: "Pour the wine and toast the new marquis", tone: "neutral", qi: 35, trust: 4, stones: 40, msg: "She let you pour for her, which at court would have been a scandal, and drank to the beetle." },
      ],
    },
    {
      li: 300,
      title: "The Field Without Edges",
      text: "Past the third rise the path opens onto a high meadow, wide and walled by nothing, and every walk Ye Mo leaves the path and strides straight through the middle of it, through the long grass, in obsidian silk. Today she stops at the very centre and turns a slow circle. “Every floor I have ever crossed had a trap in it, villain, or a courtier, which is the same thing. This one has neither. I name it mine.” She frowns, hearing herself. Then she tells you the truth she keeps for the road, in the plain voice no court has heard. “Do you know, I have not said ‘we’ once since the gate. Up here I keep forgetting to.” She looks at you as if you had done it to her on purpose, and she is not entirely sure she minds.",
      choices: [
        { label: "Promise no one at court will hear her say ‘I’", tone: "right", r: 2, qi: 35, trust: 6, msg: "She called it a treasonous kindness, and walked the meadow's middle beside you all the way across." },
        { label: "Lie down in the grass beside her, uninvited", tone: "demon", d: 2, qi: 40, affection: 7, msg: "She raised one eyebrow at the presumption, then made room, and watched the clouds without a word." },
        { label: "Ask what she would plant in a field of her own", tone: "neutral", qi: 35, affection: 3, trust: 4, skillXp: { skill: "farming", amount: 40 }, msg: "She said black orchids, then admitted she had never grown a single thing with her own hands." },
      ],
    },
    {
      li: 1000,
      title: "The Board Waits",
      text: "At the end of a thousand li Ye Mo sits on the audience rock, and the Marquis of the Third Stone's descendants are nowhere to be seen. She is quiet a long while, the way she sits only up here, chin on her hand. A thousand li, she says at last, and she has not once looked for the nearest door; she counted. From her sleeve she takes a game piece of black glass, an empress, worn smooth at the crown. For a thousand years, she tells you, she played that set alone, both sides, because no courtier ever dared to win and the ones who tried were very boring about it. “This is my empress. Without her the board cannot be played.” She sets it in your palm and closes your fingers over it. “So it will wait for you. Do not keep me waiting long, villain. I am not good at it.”",
      choices: [
        { label: "Promise her a game, played honestly", tone: "right", r: 2, qi: 45, affection: 4, trust: 7, msg: "She said she would hold you to the game, and that she fully intended to cheat." },
        { label: "Tell her you will win, and keep both empresses", tone: "demon", d: 3, qi: 50, affection: 8, msg: "Her eyes lit as they only do for a worthy enemy, and she scored a mark on her ivory tablet." },
        { label: "Ask why she never let a courtier win", tone: "neutral", qi: 40, trust: 6, stones: 50, msg: "She said winners grow ambitious and losers grow honest, and she had always needed the honest ones more." },
      ],
      keepsake: { name: "The Obsidian Empress", desc: "A game piece of black glass from the set Ye Mo played alone for a thousand years, since no courtier dared to win. She gave you her own empress, so the board cannot be played without you." },
    },
  ],

  shenyi: [
    {
      li: 100,
      title: "The Rite of the Flask",
      text: "By the eleventh rite of the Sword Pavilion, the junior carries the water, and the Sect Master is plainly senior, so Shen Yi carried the flask. On your fourth walk you took it from her, and she was so scandalised she missed a step. The dispute has gone on since. Today at the spring she fills the flask, straightens, and unfolds a leaf of paper written in her careful hand. “This one has drafted a rite for it. Clause one: the flask changes hands at the leaning stone. Clause two: neither party may complain.” She glances at you sideways, very grave. “Clause three: the Sect Master stops pretending he is not thirsty.” It is, you realise, the first rite you have seen her write rather than obey, and she is far prouder of it than she will let her face admit.",
      choices: [
        { label: "Accept her clauses and sign the rite properly", tone: "right", r: 2, qi: 30, trust: 5, msg: "She produced a brush, had you sign in correct form, and kept the leaf folded in her sleeve." },
        { label: "Propose a fourth clause: she carries nothing", tone: "demon", d: 2, qi: 35, affection: 6, msg: "She went pink, refused on principle, and then let you carry the flask the whole way down." },
        { label: "Drink first, then argue the clauses", tone: "neutral", qi: 30, affection: 3, trust: 3, skillXp: { skill: "vitality", amount: 40 }, msg: "She waited with visible restraint while you drank, then disputed the wording of the second clause at length." },
      ],
    },
    {
      li: 300,
      title: "Clear Dawn Rock",
      text: "Before dawn the ridge path passes a shelf of white rock above the cloud-sea, and Shen Yi always stops there to salute the sunrise with her sword. Today she sheathes it after the last form and sits, which she never does. By the rites of the Pavilion, she explains, a place where a vow is kept must be named, and she names it Clear Dawn Rock, and then tells you the truth she has kept for the road. Since her first execution she has dreamed of the farmer's face every night. Every night, for six years. “On the nights after we walk, this one does not dream of him. This one does not know if that is mercy or forgetting, and if it is forgetting, it is wrong.” Her voice stays level and her hands do not. She looks at the cloud-sea, not at you. “So this one asks you to remind her, here, if she ever forgets his face.”",
      choices: [
        { label: "Promise to remind her, and to remember with her", tone: "right", r: 3, qi: 40, trust: 7, msg: "She bowed to you as to an elder of the Pavilion, very correctly, and her eyes were wet." },
        { label: "Tell her the walks are hers to keep, guilt or no", tone: "demon", d: 2, qi: 35, affection: 6, msg: "She argued with you all the way down the ridge, and walked noticeably closer while she did." },
        { label: "Sit with her in silence until the sun clears", tone: "neutral", qi: 40, affection: 3, trust: 4, skillXp: { skill: "meditation", amount: 40 }, msg: "The cloud-sea burned gold beneath you both, and she said, at last, that silence had no rites either." },
      ],
    },
    {
      li: 1000,
      title: "Half a Plum Blossom",
      text: "A thousand li, and Shen Yi has kept a tally of every one, in neat strokes on the leaf where your flask rite is written. At Clear Dawn Rock she unwinds the binding of her sword hilt, and the faded scrap of plum-blossom quilt beneath it comes away in her hand. It is all she has of the woman who left her on the Pavilion steps. She draws her sword and cuts the scrap cleanly in two, her voice very formal and not entirely steady. “This one has thought on it for many li. Half of everything this one has is yours to hold. That is the rite.” She winds one half back beneath her own binding and gives you the other, and waits, mortified, with her back very straight. “It is not a pretty thing. It is the only thing this one did not get from the Tribunal.”",
      choices: [
        { label: "Wind it around your own sword hilt, as hers is", tone: "right", r: 3, qi: 45, affection: 4, trust: 8, msg: "She watched you bind it in place, checked the knot twice by the rites, and could not stop smiling." },
        { label: "Tell her you will keep this half next to your heart", tone: "demon", d: 2, qi: 45, affection: 8, msg: "She covered her face with both hands, then lowered them and said it was acceptable, very quietly." },
        { label: "Ask her to name the blossom's colour for you", tone: "neutral", qi: 40, trust: 6, stones: 50, msg: "She said the Pavilion had no word for it, so she would choose one, and called it foundling pink." },
      ],
      keepsake: { name: "Half the Plum Quilt", desc: "Half of the faded plum-blossom scrap Shen Yi was found wrapped in on the Sword Pavilion steps, cut with her own blade. The other half stays bound to her hilt: the one thing the Tribunal never gave her." },
    },
  ],

  qingmo: [
    {
      li: 100,
      title: "One Line a Walk",
      text: "Qing Mo keeps a record of the Spirit Walk in the little oilcloth notebook she carries for things too small for the world. One line a walk, no more, and the line must be agreed by both parties before the gate. The arguments take longer than the walks. Today, at the ridge-top, she reads the last hundred li back to you, dry as old paper. “Entry the thirty-first. The Sect Master claims a cloud resembled a tortoise. The chronicler disputes this. Entry the thirty-second. The cloud has since been vindicated. Entry the fortieth. Nothing happened, beautifully.” She closes the book and keeps her hand on its cover. “Strictly speaking, the Annals have no column for this. It is the only record I keep that no one can ever correct.”",
      choices: [
        { label: "Let her have the last word on today's line", tone: "right", r: 2, qi: 30, trust: 5, msg: "She wrote it with a small smile and then, in fairness, added a footnote in your favour." },
        { label: "Take the brush and write today's line yourself", tone: "demon", d: 2, qi: 35, affection: 6, msg: "She snatched the brush back, read what you had written, and did not cross it out." },
        { label: "Propose a line that both of you can cite", tone: "neutral", qi: 30, trust: 4, skillXp: { skill: "scribing", amount: 45 }, msg: "Your compromise ran to several clauses and a qualification, and she declared it the finest prose of the season." },
      ],
    },
    {
      li: 300,
      title: "The Unbound Inkstone",
      text: "At a spring on the ridge the water has worn a hollow in a black stone, smooth as any inkstone in the Upper Court, and Qing Mo grinds a stick of plain pine ink there on every walk. No star-dust. Nothing she writes with it binds anyone's memory, and she has named the place the Unbound Inkstone: ink ground here can be forgotten honestly, which is a luxury you cannot imagine. She writes a line on a flat pebble and lets the spring wash it off. Then, still watching the water, she tells you the truth she keeps for the road. “For six hundred years I have written who the world remembers. No one writes the chronicler.” The ink runs grey in the stream. “When I am gone there will be no entry. Strictly speaking, I find that I mind.”",
      choices: [
        { label: "Promise that you will remember her, ink or none", tone: "right", r: 3, qi: 40, trust: 7, msg: "She said a primary source of your standing would do very well, and then had to look away." },
        { label: "Write her name on your own palm in her ink", tone: "demon", d: 2, qi: 40, affection: 7, msg: "She watched the ink dry on your skin and did not tell you to wash it off before the gate." },
        { label: "Grind the ink for her while she writes", tone: "neutral", qi: 35, affection: 3, trust: 4, stones: 40, msg: "You ground until your wrist ached, and she cited your technique as adequate, which was high praise." },
      ],
    },
    {
      li: 1000,
      title: "A Brush That Never Lied",
      text: "At the end of a thousand li Qing Mo reads you the whole of her small notebook at the Unbound Inkstone, every line, and her voice catches only twice. Then she takes a brush from her sleeve: small, cheap, its handle chewed at the end. With it, at five years old, she wrote ‘eternal’ ten thousand times for her father, and it has never once touched the star-dust ink. It is the only brush she owns that has never written a correction. She lays it in your hand. “Keep it, so that something of mine stays honest after the Annals are done with me.” A pause, and the old dryness returns. “The hook on ‘eternal’ is still wrong. I expect you to say nothing about it.”",
      choices: [
        { label: "Swear to write only true things with it", tone: "right", r: 2, qi: 45, affection: 4, trust: 7, msg: "She said that was an absurd standard for a brush, and that she was grateful you set it." },
        { label: "Write ‘eternal’ on her wrist, hook and all", tone: "demon", d: 2, qi: 45, affection: 8, msg: "She studied the character with a scholar's frown, pronounced the hook wrong, and did not wipe it away." },
        { label: "Ask her to correct the hook, finally", tone: "neutral", qi: 40, trust: 6, skillXp: { skill: "scribing", amount: 50 }, msg: "She tried on the pebbles for an hour, failed beautifully, and said the record would show a draw." },
      ],
      keepsake: { name: "The Child's Brush", desc: "The small, chewed brush Qing Mo wrote ‘eternal’ with ten thousand times at five years old. It has never touched the binding star-dust ink, so nothing it has written was ever forced on the world." },
    },
  ],

  huaqing: [
    {
      li: 100,
      title: "Three Coppers of Scolding",
      text: "Halfway down the ridge an old mortal woman keeps a tea stall of two stools and a kettle, and Empress Hua Qing has not once let you pass it by. She sits on the lower stool, pays with coppers she counts out herself, and is scolded. The old woman has no notion who she is. In a hundred li she has told the Empress of the Upper Heavens that she is too thin, that she frowns too much, and that a woman her age ought to have more sense than to walk with a young man of your obvious character. Hua Qing takes it all with a perfectly straight face and the air of a sovereign receiving tribute. “The only person in the Nine Provinces who tells me I am wrong to my face, villain.” She sips from the plain cup. “And she charges three coppers for it. I have paid ministers far more for far less.”",
      choices: [
        { label: "Pay the old woman double, quietly", tone: "right", r: 2, qi: 30, trust: 5, msg: "The Empress noticed, said nothing, and left a jade bead under her own cup on the way out." },
        { label: "Tell the old woman exactly who she is scolding", tone: "demon", d: 2, qi: 35, affection: 6, msg: "The old woman laughed in your face and called you a liar, and the Empress has rarely looked so pleased." },
        { label: "Agree with the old woman that she is too thin", tone: "neutral", qi: 30, affection: 3, trust: 3, skillXp: { skill: "cooking", amount: 40 }, msg: "The Empress gave you a look that had ended dynasties, and ate the extra dumpling anyway." },
      ],
    },
    {
      li: 300,
      title: "Where Nothing Is Said",
      text: "Near the ridge-top a ledge juts into the wind, and the wind there is so loud it swallows a voice before it reaches the next pine. Empress Hua Qing found it on your fortieth walk and has stopped there on every walk since. Today she stands at the very edge, her sleeves snapping, and tells you she has named it. “The Ledge Where Nothing Is Said. In three thousand years it is the only place I have found where no one is listening.” Then she turns into the wind and says something: one word, you think, or a name. You hear none of it. She steps back with her face composed, as though she had set something heavy down on the ledge. She does not tell you whose name it was, and you do not ask. “I would have you know, villain, that I would not have done that in front of anyone else.”",
      choices: [
        { label: "Stand between her and the drop while she speaks", tone: "right", r: 2, qi: 35, trust: 7, msg: "She noticed, as she notices everything, and said only that your footing was acceptable." },
        { label: "Turn into the wind and say her name, unheard", tone: "demon", d: 2, qi: 40, affection: 7, msg: "She looked at you a long moment, and then remarked that empresses are permitted to wonder." },
        { label: "Mark the ledge with a cairn so she can find it", tone: "neutral", qi: 35, affection: 3, trust: 4, skillXp: { skill: "mining", amount: 40 }, msg: "She approved the cairn's proportions, corrected the top stone, and called it a very small monument." },
      ],
    },
    {
      li: 1000,
      title: "The Silkworm Seal",
      text: "At the end of a thousand li you come down to the tea stall again, and the old woman tells the Empress she looks happier, which is impertinent. Hua Qing pays her three coppers and takes it. On the road beyond she draws a seal from her sleeve: worn soapstone, no bigger than a thumb, carved with a single mulberry leaf. The seal of the minor house she was born to, from the silkworm years, before the Cloud Throne. She has not pressed it to anything in three thousand years. Every other seal she owns commands armies, or ends them. This one commands nothing. She sets it in your palm without looking at you. “That is why it is honest. I find I want you to have the honest one, villain.” A pause. “Do not make a speech. I shall know if you are about to.”",
      choices: [
        { label: "Thank her plainly and make no speech at all", tone: "right", r: 2, qi: 45, affection: 4, trust: 7, msg: "She nodded once, satisfied, and walked the rest of the way with her shoulder nearly against yours." },
        { label: "Press the seal to her wrist, as if signing her", tone: "demon", d: 3, qi: 45, affection: 8, msg: "She looked at the tiny mulberry leaf on her skin and said it was the boldest decree issued in her presence." },
        { label: "Ask what her house's silkworms were called", tone: "neutral", qi: 40, trust: 6, stones: 60, msg: "She named every worm-shed gravely, in order, and admitted she had cried when the last one closed." },
      ],
      keepsake: { name: "The Silkworm Seal", desc: "A worn soapstone seal carved with a single mulberry leaf, from the minor house Hua Qing was born to before the Cloud Throne. It commands nothing, which she says is why it is the only honest seal she owns." },
    },
  ],

  xinglan: [
    {
      li: 100,
      title: "Today's Draft",
      text: "At the Mountain Gate, before every walk, Saintess Xing Lan tells you the day's draft. Three lines, crisp as a verdict: a hawk over the second ridge, a broken sandal strap, and you will say ‘remarkable’ at the top. Your part is to break one. You have found that she reads Heaven's pages far better than she reads a man who is trying. Today you take a different path at the fork, retie her sandal before it can break, and say nothing whatsoever at the top, very deliberately. She waits. You say nothing. She narrows her eyes. “A hundred li, and you have broken forty-one of my drafts. Heaven has managed three in five hundred years.” Then, surprising herself, she laughs. “Don't stop. I have begun to look forward to being wrong.”",
      choices: [
        { label: "Ask her to write tomorrow's draft with you", tone: "right", r: 2, qi: 30, trust: 5, msg: "She wrote half and left you a blank margin for the rest, which she had never done for anyone." },
        { label: "Take her hand mid-sentence and walk on", tone: "demon", d: 2, qi: 35, affection: 6, msg: "She stopped reciting the draft entirely and did not finish her sentence for a good while." },
        { label: "Say ‘remarkable’ after all, to be fair", tone: "neutral", qi: 35, affection: 3, trust: 3, msg: "She marked the draft correct with great satisfaction, then admitted she had rather hoped you would not." },
      ],
    },
    {
      li: 300,
      title: "The Unread Hollow",
      text: "Below the ridge-top an overhang of grey rock hides the sky so completely that, at noon, there is nothing above you but stone. Xing Lan ducks into it on every walk and breathes out, as though she had been holding it since the gate. She calls it the Unread Hollow: up there everything is a page, and in here there is nothing to read, and nothing can read her. She sits with her back to the rock. Then she gives you the truth she keeps for the road, and her voice is quieter than you have ever heard it. “I could read your next line. I always could. I stopped looking two hundred li ago.” She does not look at you. “I want to hear it when you say it. Do you understand what that costs me? I have known the end of everything for five hundred years.”",
      choices: [
        { label: "Promise always to say what you mean to her", tone: "right", r: 2, qi: 40, trust: 7, msg: "She said that was the first promise she had heard in five centuries without knowing it was coming." },
        { label: "Tell her you'll give her lines she can't foresee", tone: "demon", d: 2, qi: 40, affection: 7, msg: "She said that was presumptuous, then sat a little closer under the rock to hear the first of them." },
        { label: "Sit in the hollow and read nothing at all", tone: "neutral", qi: 40, affection: 3, trust: 4, skillXp: { skill: "meditation", amount: 40 }, msg: "You sat in the stone quiet until the shadows moved, and she did not once quote anything." },
      ],
    },
    {
      li: 1000,
      title: "A Stone From the Crater",
      text: "At the end of a thousand li Xing Lan stops at the Unread Hollow and, for once, does not tell you what comes next. She takes a pebble from a pouch at her throat: dark, pitted, faintly warm, with a fleck of silver in it that catches no light from anywhere. A piece of the star that fell the night she was born, from the crater where the orchid grew. Her mother pressed it into her hand on the morning the Court came for her, and she has worn it for five hundred years, unread. “I don't know what you'll say when I give you this. It's the most extraordinary feeling. I can't recommend it.” She sounds almost frightened by it. She sets it in your palm. “Keep it. Something small, from before I was Heaven's anything.”",
      choices: [
        { label: "Wear it at your throat, as she did", tone: "right", r: 2, qi: 45, affection: 4, trust: 7, msg: "She watched you knot the cord, and said nothing at all, which from her was a great deal." },
        { label: "Say something she could never have guessed", tone: "demon", d: 2, qi: 45, affection: 8, msg: "She went perfectly still, and then whispered that she would read that line every night for years." },
        { label: "Ask what her mother said to her that morning", tone: "neutral", qi: 40, trust: 6, stones: 50, msg: "She told you, word for word, and said she had never repeated it to anyone, Mo Qing included." },
      ],
      keepsake: { name: "The Crater Stone", desc: "A dark pitted pebble from the fallen star of the night Xing Lan was born, taken from the crater where the orchid grew. Her mother pressed it into her hand the morning the Court came for her." },
    },
  ],

  chiyue: [
    {
      li: 100,
      title: "Peach Stones at Heaven",
      text: "Every walk you carry a peach up the ridge. Never a pear. Matriarch Chi Yue races you to the outcrop at the top, cheats outrageously, wins, and then holds out her hand for it as a conqueror holds out her hand for a crown. She eats half and gives you the other half, and then she stands at the edge of the cliff, weighs the stone in her palm, and throws it as hard as she can, straight up at the sky. She has done it for a hundred li. “Thirty thousand years I've thrown armies at Heaven, boy. It's very relaxing to throw something small.” She watches the stone fall somewhere into the valley and smiles, slow and fond. “Down there a hundred peach trees are going to come up in all the wrong places. I find that delightful.”",
      choices: [
        { label: "Plant your stone properly, so one grows true", tone: "right", r: 2, qi: 30, affection: 3, trust: 5, msg: "She called you sentimental, and then checked the spot on the way down to make sure you had done it right." },
        { label: "Throw yours higher than hers", tone: "demon", d: 2, qi: 35, affection: 6, msg: "Your stone sailed past hers into the cloud, and she laughed until the pines shook and called it war." },
        { label: "Bargain for the larger half next time", tone: "neutral", qi: 35, trust: 4, skillXp: { skill: "might", amount: 40 }, msg: "She said no one had haggled with her over fruit since the sky tore, and gave you the smaller half again." },
      ],
    },
    {
      li: 300,
      title: "The Little Rim",
      text: "On the east side of the ridge a bare ledge looks out over nothing, and at dawn the sky behind the clouds goes faintly red. Chi Yue sits there with her legs over the drop as if over the arm of her throne, and she has named it the Little Rim. “You stood on a ledge just like this one, boy, ten thousand years ago, at the edge of my Abyss, and told me no. Very politely.” She smiles at the red sky. Then she gives you the truth she keeps for the road, without turning her head. When Heaven burned your name out of the world, she went to the rim on the day you had refused her, every year, for ten thousand years. The only one left who remembered. Her voice goes dangerously quiet. “I don't make a habit of grief, boy. It's dull. Don't make me do that again.”",
      choices: [
        { label: "Promise her she will never stand that vigil again", tone: "right", r: 3, qi: 40, trust: 7, msg: "She said nobody keeps promises to her, then pinched your cheek and said you might be the first." },
        { label: "Tell her you'd refuse her again, just as politely", tone: "demon", d: 2, qi: 40, affection: 7, msg: "She laughed so hard the clouds below scattered, and said that was precisely why she had kept coming." },
        { label: "Sit beside her and watch the red sky go gold", tone: "neutral", qi: 40, affection: 3, trust: 4, skillXp: { skill: "meditation", amount: 40 }, msg: "The red faded to ordinary gold, and she said she had forgotten that dawns were allowed to do that." },
      ],
    },
    {
      li: 1000,
      title: "General's Bell",
      text: "At the end of a thousand li Chi Yue races you to the outcrop once more, and for the first time in a thousand li she lets you win. She is not graceful about it. At the top she unhooks something from her scarlet sash: a dented copper bell on a cord of braided goat hair, green with age. General's bell. The goat she herded on a mountain before she ever drew in qi, the one who went up anything and ate whatever was at the top. It has come with her through thirty thousand years and a torn sky. “I kept nothing else from before, boy. Not my name as it was. Not my mother's face.” She hangs it from your belt with her own hands. “It rings whenever someone climbs something foolish. You'll find it rings a great deal.” She flicks it. It rings.",
      choices: [
        { label: "Swear to carry it up every foolish mountain", tone: "right", r: 2, qi: 45, affection: 4, trust: 7, msg: "She said that was the only oath worth swearing, and that General would have approved of you." },
        { label: "Tell her it rings for her too, and always will", tone: "demon", d: 3, qi: 50, affection: 8, msg: "Her eyes went crimson and delighted, and she said that was a very bold thing to tell an old rebel." },
        { label: "Ask what General ate at the very top", tone: "neutral", qi: 40, trust: 6, stones: 60, msg: "She said a magistrate's hat, once, and laughed all the way down the ridge at the memory of it." },
      ],
      keepsake: { name: "General's Bell", desc: "A dented copper goat-bell on a cord of braided goat hair, from General, the goat Chi Yue herded before she ever drew in qi. It has come with her through thirty thousand years and a torn sky." },
    },
  ],
};
