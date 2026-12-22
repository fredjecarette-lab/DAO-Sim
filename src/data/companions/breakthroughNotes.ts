// Breakthrough congratulations, six per companion in three bands (written with Gemini, Nov 2026).
// After each breakthrough the game picks 1–3 met companions (max one note per companion per real day).
// Bands: "early" = reaching realms 1–4 (Qi Condensation I … Foundation Establishment)
//        "mid"   = realms 5–9 (Golden Core … Dao Sovereign)
//        "late"  = realms 10–13 (Mahayana Ascension … Eternal Dao Monarch)
// Exactly 2 notes per band per companion = 6 per companion, all 41 companions (246 notes total).
// Companions with "staysInDomain": true live in their own domains: their notes arrive as a letter,
// a messenger, a gift, a sending-talisman, never in person at Cloudpeak.
// {realm} may be used and becomes the realm just reached (e.g. "Golden Core"). Optional.
// Rewritten Dec 2026: each note gives one thing worth learning (a custom of her people for marking a crossing,
// what the band's realms mean in her sect's teaching, her own first crossing, how the Script records his).
// A note only knows its band, so its lore fits any realm in it. Romance follows the bond: lover's lines wait on
// her milestone flags (ms_<id>_2 first kiss, ms_<id>_4 first night); a sworn brother's "Brother" on his oath
// (ms_<id>_4 or bond_<id>_complete); anything that states the Sovereign's past waits for minChapter 10.

import type { StoryGate } from "../../game/storyGate";

export type BreakthroughBand = "early" | "mid" | "late";

export interface BreakthroughNote extends StoryGate {
  band: BreakthroughBand;
  /** 1–3 sentences. *Actions in asterisks*, speech in “curly quotes”. */
  text: string;
  /** Her/his private thought, one sentence, no quotes or asterisks. */
  thought: string;
}

export const BREAKTHROUGH_NOTES: Record<string, BreakthroughNote[]> = {
  linyue: [
    {
      band: "early",
      text: "*A twist of paper on your doorstep holds dried chrysanthemum and a note in a careful, cramped hand.* “The Fairy who raised me says a new realm runs hot for three days and you only feel it on the third. So this is for the third day... I counted. Sorry. Brew it weak.”",
      thought: "I counted the days on my fingers twice, which is exactly the sort of thing he’ll notice and be kind about.",
    },
    {
      band: "early",
      text: "“Can I tell you something silly, Senior Brother?” *Lin Yue is on the terrace steps with her basket, talking before her nerve goes.* “My vein heals outward. It took me four years to reach the first layer, because Gentle Dew kept leaking into whoever was sick nearby. You reached {realm} in a season. I’m so glad. I’m only a little jealous.”",
      thought: "Four years for my first thread, and I’d spend them again to have learnt to wait outside his door like this.",
    },
    {
      band: "mid",
      text: "*She hands you a page torn from her herbal; across the top, in her best brush, is your name.* “My guardian kept a page for every breakthrough in the valley: the date, the weather, what the patient ate. I started yours the night I first climbed your stair. {realm}: clear sky, you skipped breakfast, I noticed.”",
      thought: "His page is the longest in my whole herbal, and I haven’t been brave enough to show him what’s in the margins.",
    },
    {
      band: "mid",
      minChapter: 3,
      text: "“When my brother broke through, something always fell into his hands: a cave, a sword under a waterfall, a voice in his ring.” *Lin Yue folds her hands round the broth bowl to keep them still.* “Nothing fell into yours. You sat nine nights and I brought the water. I think that’s why I trust it.”",
      thought: "Heaven paid my brother in miracles and him in nothing, and only one of them ever asked whether I’d eaten.",
    },
    {
      band: "late",
      minTale: 4,
      text: "*Lin Yue holds out her bare wrist under the lantern as you come down from seclusion, before you can ask.* “Still nothing. No knot, no red, just me. You always look there first, {name}... even at {realm}. I don’t mind. I’ve started looking at yours.”",
      thought: "He climbed to the far end of the sky and still came down to check a thread he cut years ago, and I want to keep him for being so foolish.",
    },
    {
      band: "late",
      flag: "ms_linyue_5",
      text: "*A slip pushed under your door at dawn, the brush shaky, as if written in bed.* “The charm on your wrist kept me awake all night. Ninety beats at the worst of it, then sixty, then slow as sleep. I counted every one from across the mountain. Come home and let me count them properly.”",
      thought: "They say a pulse this far up the path hardly needs to beat, and I counted it anyway, because it was his.",
    },
  ],

  waner: [
    {
      band: "early",
      text: "*A hand mirror in a red lacquer case lands on your desk, wrapped in a note that smells of plum.* “Crimson Moon tradition, my saint: a mirror for every crossing, to rehearse the humble face you’ll wear when you tell everyone it was nothing~ Yours needs no rehearsal. Keep it anyway.”",
      thought: "My first mirror cracked the morning after my first crossing, and I still think it saw something in me I didn’t.",
    },
    {
      band: "early",
      text: "“Shall I tell you a secret about mine?” *Ye Wan’er perches on your windowsill, fan half open.* “I set my Foundation in the middle of a banquet while an Alliance elder lectured me on modesty. Not one guest noticed. You did yours alone on a cold floor and I felt it two courtyards away. Which of us is the better actor~?”",
      thought: "Two courtyards away, and it landed on me like a cue I’d been waiting the whole act to hear.",
    },
    {
      band: "mid",
      text: "*She is lounging in the doorway of your seclusion room before the dust has settled.* “Our grandmistress taught that whatever face you wear when your core sets, you wear for life, so choose it well. Every crossing since, you come out wearing the same face, {name}. I’m almost disappointed. Almost~”",
      thought: "I keep waiting for the mask to slip at a breakthrough, and it never does, because it was never the mask.",
    },
    {
      band: "mid",
      text: "*A hand-lettered playbill is pinned to your door with one of her hairpins:* ‘Act Three. The Villain Ascends: {realm}. Offstage, as usual.’ *Smaller, beneath:* “Heaven never stages your climbs, my saint; it only writes the heroes’. So I’m keeping the programme myself. Front row, every night.”",
      thought: "Somebody ought to keep the playbills of a play Heaven refuses to put on, and it may as well be the only critic who matters.",
    },
    {
      band: "late",
      text: "*Ye Wan’er closes her fan and lays it on your desk, which she has never once done in company.* “In the old Gorge theatres they snuff one lamp before the last act, so the audience knows to stop breathing. I snuffed mine when you went in. I lit it again just now. I don’t think I breathed in between.”",
      thought: "Years of watching the world from balconies, and he is the only performance I have ever forgotten to breathe through.",
    },
    {
      band: "late",
      flag: "ms_waner_4",
      text: "“Hold still and let your critic inspect the conqueror.” *Her fingers find the knot of your sash in the dark of your doorway, slow and theatrical and very pleased.* “Half the Nine Provinces are writing reviews of {realm} tonight. Mine is the only one being written in your bed~”",
      thought: "Let the world tremble in the stalls; I’ll take the curtain call nobody else is allowed to see.",
    },
  ],

  qingxue: [
    {
      band: "early",
      text: "*Su Qingxue stops at your threshold with her inspection notebook open.* “Sect Master {surname}. At Azure Peak, a disciple who breaks through ties a strip of white silk to the Frost Bell’s rope; mine has nineteen. There is no bell here, so I have written the date in this instead. Only the date.”",
      thought: "A bell-keeper would want the hour as well, so I took the hour, and I could not say why.",
    },
    {
      band: "early",
      text: "“One: Azure Peak makes its disciples break through sitting in snow, so the qi learns cold before it learns pride. Two: you did it beside a brazier.” *She sets a saucer of chilled jasmine tea on your bench, the rim frosted by her own fingertips.* “Three: it worked regardless. I find that irritating.”",
      thought: "If I leave before he answers, he will not notice that my ears are warm.",
    },
    {
      band: "mid",
      text: "*She draws her sword a hand’s breadth and holds the flat near your chest.* “Azure Peak tests a new core this way: the steel frosts grey for a common grade, white for a fine one. Yours...” *The blade goes back into its sheath at once.* “Do not ask me what colour. I am still deciding whether to report it.”",
      thought: "The steel went as clear as river ice, which no manual describes, and I have told no one, not even my own sword.",
    },
    {
      band: "mid",
      text: "*She finds you on the north terrace and stands a careful sword’s length away.* “The page Heaven wrote for me said I would hold a hero’s hand through his tribulation and call it love. I stood on the wall for yours instead, sword half drawn in case something came for you.” *She straightens a cuff that does not need it.* “Nothing did. Good.”",
      thought: "According to Heaven I stood guard over the wrong man’s tribulation, and according to me I finally stood over the right one.",
    },
    {
      band: "late",
      text: "*Su Qingxue lays her frost blade across her knees on the step beside you.* “Our oldest manual calls this height the great vehicle: a sword so broad another may stand on the flat of it. I copied that line at nine and thought it a figure of speech.” *She does not look at you.* “I have decided to stand on it, Sect Master {surname}.”",
      thought: "I said it without numbering a single point, and the snow did not fall one flake harder, as I was always warned it would.",
    },
    {
      band: "late",
      flag: "ms_qingxue_4",
      text: "“One: the sky over the peak was silent for an hour after {realm}. Two: I timed it. Three...” *She stops counting, takes your hand and lays it against her scabbard, so you can feel that the frost has gone out of the steel.* “Three is that. Stay until morning. The court can wait one item.”",
      thought: "I have never once lost count of my own points, and tonight I lost it at three.",
    },
  ],

  shenlian: [
    {
      band: "early",
      text: "*Shen Lian taps a vial against your collarbone and sniffs, delicately.* “Pill-sweat smells of iron the first day after a crossing, little Sovereign; that’s the dross leaving. Yours smells of nothing at all, which is either remarkable discipline or you’ve been skipping my pills. Which is it, child?”",
      thought: "He took none of the pills, I’d stake my furnace on it, and his channels are cleaner than anything I ever refined.",
    },
    {
      band: "early",
      text: "“The Sanctuary’s elders teach that every crossing must be made alone, child: one cultivator, one cushion, no warmth but his own.” *She slides a jade cooling-lozenge onto your saucer.* “That is precisely the doctrine I was expelled for disagreeing with. Take the lozenge. Or don’t, and come and argue theology.”",
      thought: "Twenty years of exile for one disagreement, and I would pick the same quarrel tomorrow if it brought me up this mountain again.",
    },
    {
      band: "mid",
      text: "*She leans on the alchemy counter, not teasing now.* “My master taught that at the core you become your own cauldron, and it’s the one batch you can’t tip out if it cracks. I cried over mine; it came out a shade off true. Yours didn’t crack, child. I checked twice.”",
      thought: "I checked his core twice and my own heart once, and only one of them was steady.",
    },
    {
      band: "mid",
      flag: "ms_shenlian_2",
      text: "*A lacquered case arrives smelling of plum and furnace smoke: two cups, and a prescription in her slanting hand.* ‘For the patient at {realm}: one cup of twice-warmed lotus wine, taken in my rooms, under supervision. Repeat until all symptoms of modesty subside.’",
      thought: "I wrote him a prescription for myself and stamped it with my old Sanctuary seal, which I swore never to use again.",
    },
    {
      band: "late",
      minChapter: 10,
      text: "*Shen Lian presses a cup of century lotus elixir into your hand and keeps hold of it a moment too long.* “I’ve called you child since the day you climbed my stair, and now the whole sky knows you were old before my Sanctuary had a name. I am not going to stop, little Sovereign. Somebody has to keep you humble at {realm}.”",
      thought: "Older than my whole profession, and he still lets me call him child, which is the kindest thing anyone has let me get away with.",
    },
    {
      band: "late",
      flag: "ms_shenlian_4",
      text: "“Twin-cauldron theory, revised.” *She has drawn it on the back of your door in charcoal: two furnaces, one flame.* “The Sanctuary swore two cultivators sharing a fire burn each other out by the third crossing. We’re well past the third, {name}, and I’m still warm. Come and help me write up the results.”",
      thought: "They burnt my notes for this experiment, and now I have the proof, and I would rather keep it to myself.",
    },
  ],

  ruoxi: [
    {
      band: "early",
      text: "*Bai Ruoxi drops a practice stave at your feet.* “Bai clan test. Heir breaks through, heir walks the frozen river the same morning. Ice cracks, foundation’s soft.” *She jerks her chin at the courtyard flags.* “No river here. Walk those. Ten exchanges after.”",
      thought: "I walked the Silverbank at fifteen and heard it crack under my left heel, and I have never told anyone that.",
    },
    {
      band: "early",
      text: "“Three things.” *She ticks them off on scarred knuckles.* “Stance didn’t shift when the pressure hit. Breath stayed under four counts. You came out hungry, not proud.” *A short nod.* “That’s {realm} done right. Most I fought on the road did it wrong.”",
      thought: "Thirty-one masters between Frostveil and here, and not one of them came out of a crossing hungry instead of proud.",
    },
    {
      band: "mid",
      text: "*Ruoxi plants her glaive by the arena wall.* “Grandmother’s art opens its fourth form only at the core. Elders gave the whole art to a stranger before I got there.” *Her jaw works.* “So I watched your crossing to see what I missed. Felt like a door. Bring a weapon tomorrow.”",
      thought: "Grandmother wrote that the fourth form feels like a door swinging open, and today I finally believe she wasn’t exaggerating.",
    },
    {
      band: "mid",
      text: "*A strip of clean linen lands in your lap.* “Wrists. A crossing this high jars the small bones; mine ached a month after my core.” *She sits down close enough that her shoulder touches yours, and leaves it there.* “Spar at dawn. I won’t go easy on the wrist.”",
      thought: "My shoulder against his for the length of one breath, and I counted it like a hit landed.",
    },
    {
      band: "late",
      text: "*Bai Ruoxi tosses a sealed letter on your table: Bai clan crest, unopened.* “Elders. Third this year. They’ve heard about {realm} and want the heiress home.” *She sets her boot on it.* “Telling you so you know I’m not going. Don’t make anything of it.”",
      thought: "They threw me out for losing an art to a stranger, and now they’d take me back for standing near a man they fear.",
    },
    {
      band: "late",
      flag: "ms_ruoxi_3",
      text: "“Forty-seven marks on that wall. All losses to you. Counted them again while you were in there.” *Her grip closes round your forearm, hard.* “Never wanted a smaller number. Still don’t. Right flank’s mine, {name}. Always was.”",
      thought: "I paid the only compliment I have ever paid anyone and it came out as a threat, and he understood it perfectly.",
    },
  ],

  qingcheng: [
    {
      band: "early",
      text: "*Gu Qingcheng closes a red-silk ledger as you pass the courtyard arch.* “When I copied the Upper Court’s books, every crossing in the Nine Provinces was entered by tithe district, as revenue. Yours would have gone in column nine, ‘irregular’. I’ve opened you a page of your own, Sect Master. No tithe owed.”",
      thought: "Nine years I copied other people’s breakthroughs as income, and his is the first I have ever entered as good news.",
    },
    {
      band: "early",
      text: "*Beside your chair: a carafe of amber wine and a neatly initialled receipt.* “In the Metropolis, a house that backs a cultivator sends one jar for every layer he climbs, so the market sees it still believes. Our cellar will run dry long before you do. I’ve entered the shortfall as interest, payable in conversation.”",
      thought: "There is a clause on that receipt in very small hand, and I shall be insulted if he does not find it.",
    },
    {
      band: "mid",
      text: "*She runs a fingernail down a fresh courier dossier, smiling over her wine.* “Three merchant houses asked about the light over Cloudpeak, and one Tribunal assessor. In my palace years they flew down to weigh every new soul and decide whether Heaven had approved it. I’ve sold him a lovely map. It leads to a marsh.”",
      thought: "The assessor will be three days in the reeds, and I have not enjoyed a sale so much since I left the palace.",
    },
    {
      band: "mid",
      flag: "ms_qingcheng_4",
      text: "“Clause three of our understanding allows me to cancel my evening for a breakthrough of note.” *A silver hairpin taps the doorframe; she is already inside.* “I wrote clause three. I also decide what is of note. {realm} qualifies, my lord. Sit. There’s a term I want to renegotiate without witnesses.”",
      thought: "I drafted clause three as a jest, and he has never once let me pretend that it was one.",
    },
    {
      band: "late",
      text: "*Gu Qingcheng stands at the lattice with the parted clouds behind her and her ledger shut.* “I’ve kept books since I was fourteen, my lord, and every one of them balances in the end; that is what books are for. I tried to enter {realm} tonight and couldn’t find the other side of the sum. I think I’ll stop trying.”",
      thought: "Eighteen years since they gave me away as a birthday gift, and the first thing I ever chose to stand beside is the one thing I cannot value.",
    },
    {
      band: "late",
      flag: "ms_qingcheng_3",
      text: "*She presses her old cipher-seal, the one she carried out of the Upper Court in her sleeve, into your palm and folds your fingers over it.* “Every secret I own sits under that. The Phoenix Pavilion is closed to the world tonight, and I am not keeping a single one from you.”",
      thought: "I carried that seal out of a palace so no one could ever own me, and I have just handed it over without drafting terms.",
    },
  ],

  sutang: [
    {
      band: "early",
      text: "*Su Tang skids up to the veranda with a basket of osmanthus cakes.* “They say at the border market, when somebody breaks through, every teahouse pours a free ‘rising pot’ all day! Nobody poured one for you, so I did. By my count that’s eleven cups on your tab, Sect Master.”",
      thought: "I brewed the rising pot with the good leaves, the ones I was saving, and I didn’t even mind.",
    },
    {
      band: "early",
      text: "*A peach ribbon knotted round your doorknob, a note tucked underneath.* “You didn’t hear it from me, but the kitchen aunties swear your robes glowed through the wall. Also: I reached the first layer once, two years ago, scrubbing pots. Nobody noticed. I’m only telling you because you’d have noticed.”",
      thought: "Maids break through in sculleries all the time and the world calls it a cramp, and he’s the first person I ever wanted to tell.",
    },
    {
      band: "mid",
      text: "“Between you and me...” *Su Tang refills your cup and drops her voice.* “A merchant at Qingyun offered a hundred stones to the first ferryman who saw Cloudpeak’s light go gold. Nine ferrymen claim it. All lying. I was on the roof. I won.”",
      thought: "I sat on a cold roof half the night to be first to see it, and then I didn’t sell it to anybody.",
    },
    {
      band: "mid",
      text: "*No chatter tonight. Su Tang sits on your step with the teapot in her lap and both hands round it.* “Lightning hit the east roof. I was under it. I counted twelve strikes. I don’t like that sky.” *Then, smaller:* “You’re all right. Good. I’ll pour.”",
      thought: "Twelve strikes and I stayed for every one, which is the bravest, stupidest thing a maid ever did for her master.",
    },
    {
      band: "late",
      minTale: 4,
      text: "“Forty-one teahouses, nine ferries and one laundry all sent the same word tonight, Sect Master: congratulations, from people who’ll never meet you.” *Su Tang lays the slips across your desk like a hand of cards.* “The Script never gave one of them a name. You’re the first great man they ever wanted to send anything to.”",
      thought: "Every person the Script forgot to name poured a cup for him tonight, and I got to carry the tally.",
    },
    {
      band: "late",
      flag: "ms_sutang_2",
      text: "*A teacup turned upside down on your windowsill: her private sign for ‘not for sale’.* “All my mother left me was ‘Tang’ on a slip, in a nice hand. So I’ve written you a slip too. It says how high you’ve climbed, and under it, mine. Don’t you lose it.”",
      thought: "Two names on one slip in my very best hand, and I’m not telling a soul in the whole Teacup Court.",
    },
  ],

  luchen: [
    {
      band: "early",
      text: "*Lu Chen salutes so hard his scabbard swings into his knee.* “Big Brother {surname}! Master always said that after a crossing a swordsman cuts one perfect stroke at dawn and then doesn’t draw for a whole day, so the qi learns to wait! I’ve never managed the second part. Will you show me?”",
      thought: "One perfect stroke, then patience; I can do the stroke, and I think Big Brother might be the patience.",
    },
    {
      band: "early",
      text: "“I gathered my first thread of qi the night Master died. I was sitting up with him and it just happened.” *Lu Chen sets two jugs of spring wine on your porch and rubs his nose hard.* “I always thought it was a sad thing. Watching yours, I think maybe he gave it to me. Sorry! That’s a lot to say over wine!”",
      thought: "Eight years and I’ve never told anyone that, and Big Brother just nodded like it was the most natural thing in the world.",
    },
    {
      band: "mid",
      text: "*He bursts in with sweat on his brow and his sword humming at his hip.* “Big Brother! The Alliance pamphlets say a demon’s breakthrough comes with black clouds and wailing babies! I stood on the wall the whole time! White clouds! One goose! I’m writing to them!”",
      thought: "I’m going to write the Alliance a very polite, very long letter, and Big Brother says they’ll use it to light their stoves.",
    },
    {
      band: "mid",
      text: "“Riding the wake!” *Lu Chen bounds into the arena grinning.* “That’s what Master called it when a junior breaks through in the same hour as his elder: you get carried along behind the big ship! I went up a layer while you reached {realm}, Big Brother! I didn’t even try!”",
      thought: "Master said riding the wake means you owe the ship, and I mean to pay it back with every stroke I’ve got.",
    },
    {
      band: "late",
      text: "“Master’s school had a saying for heights like {realm}: past the clouds, a sword stops cutting and starts carrying.” *Lu Chen stands at the foot of your stair in the settling thunder, unusually quiet.* “I never understood it. Then I watched the whole mountain lean on you tonight. I want to carry something too, Big Brother. Give me something heavy.”",
      thought: "I used to think heroes lived in old chronicles, and now I know one lives at the top of a crooked stair and lets me sweep it.",
    },
    {
      band: "late",
      text: "*Lu Chen raises a bowl of spring wine to the clear sky, then, very solemnly, pours a second bowl onto the step.* “One for you, Big Brother, and one for Master, because he’d have climbed the inn roof to watch {realm} and fallen off it. He always fell off things. Drink with me! I’ll skip the morning speech!”",
      thought: "Master fell off every roof in the valley trying to see the stars, and tonight I finally saw what he was looking for.",
    },
  ],

  hanfeng: [
    {
      band: "early",
      text: "*Han Feng tosses you a skewer of roasted ribs and uncorks his gourd with his thumb.* “In the Imperial Guard, kid, a man who went up a layer got a free skewer and his rations docked a week, ’cause he’d eat like two. Captain called it paying for the new floor. Eat. You’re not docked. Heh.”",
      thought: "Nobody has docked my rations in twenty years, and I still eat every skewer like the captain’s watching.",
    },
    {
      band: "early",
      text: "“Body-tempering men don’t get the pretty light show.” *Han Feng leans on your veranda post, chuckling.* “We break through with a crack in the spine you can hear across the yard, then we can’t sit for three days. Yours sounded softer. Keep that, kid. Bones last longer when they don’t shout.”",
      thought: "Half the lads thought a boar had hit the gate, and he walked out without even rubbing his back.",
    },
    {
      band: "mid",
      text: "*Two taps on the gourd as he steps out of the dusk.* “{realm}, Sect Master. At Black Reed, a man who went up a realm poured one for the lads who never would.” *He pours thirty-one splashes onto the dirt, slowly, counting under his breath.* “Then he got the last cup. Here. Yours.”",
      thought: "Thirty-one names, and I said every one out loud tonight because he stood there and waited till I’d finished.",
    },
    {
      band: "mid",
      flag: "ms_hanfeng_3",
      text: "*Han Feng is humming on the wall when you find him, badly: a marching tune with a silly last verse.* “Little Bao’s. He’d sing it whenever somebody in the squad made rank, off-key on purpose, so they’d laugh instead of getting proud.” *He clears his throat.* “Sang it for you. Don’t get proud. Heh.”",
      thought: "Twenty years since I sang Bao’s verse for anyone, and it came out of me before I knew it was still in there.",
    },
    {
      band: "late",
      text: "*The old guard straightens his coat, which he never does, and pours one careful splash on the earth.* “The prince I guarded wanted {realm} more than his life, Commander. Spent four years and a province trying. You got there without spending one of us.” *He meets your eyes.* “That’s the difference. That’s all of it.”",
      thought: "I buried good men for a prince who climbed on their backs, and now I serve one who won’t let anybody carry him.",
    },
    {
      band: "late",
      text: "*Han Feng taps his gourd twice and holds it out to you instead of drinking.* “Old soldier’s law: the man who can’t get drunk any more drinks first, so the rest of us can. You’re past drunk now, Commander, all the way up there. Pour it deep anyway. I’ll do the staggering for both of us.”",
      thought: "Somewhere along the road the kid stopped being a kid, and I never once noticed the day.",
    },
  ],

  yunxi: [
    {
      band: "early",
      text: "*A crane of folded mist-silk settles on your desk and opens into a letter in an unhurried hand.* “In Azure Mist, Young Master {surname}, the springs announce a breakthrough by steaming a little warmer for the one who climbed. Mine warmed this morning. They have never done so for anyone outside the valley. I am told this is not my concern. I am making it so.”",
      thought: "I stood ankle-deep in the third spring for an hour to be certain, and I was certain in the first breath.",
    },
    {
      band: "early",
      needs: ["linyue"],
      text: "*A porcelain jar of roasted lotus seeds and a slip of rice paper arrive by valley courier.* “Little Yue wrote of your breakthrough before the ink was dry: three pages, mostly about whether you had eaten. I wrote back three lines. She will say that is very like me. Take these with your evening tea, and do not climb faster than your roots.”",
      thought: "I raised her to be careful with her heart, and she has given it to the one man whose page I cannot read.",
    },
    {
      band: "mid",
      text: "*Cool vapour slips under your lattice and leaves a pressed lotus petal and a letter on the sill.* “The valley’s founder planted a lotus seed in the first pool on the day her core set, and taught that a core is like it: the whole flower curled inside, ruined if forced open too soon. I have watched a hundred cultivators pry theirs open for glory. You have let yours bloom in its season, Sect Master. It is rarer than you know.”",
      thought: "He climbs like someone with no reason left to hurry, and I have stopped pretending I do not listen for his ridge.",
    },
    {
      band: "mid",
      text: "*A jade sending-talisman chimes on your table and breathes her calm voice into the room.* “The mist misbehaved again when you reached {realm}. It drifted out of the valley and lay across your road for an hour, like a dog waiting at a gate. I did not send it. I have stopped telling it not to go.”",
      thought: "A hundred and twenty years of perfect command over my own mist, and it learnt disobedience from me the day I met him.",
    },
    {
      band: "late",
      text: "*Fog gathers in the high eaves and condenses into a scroll under azure wax.* “At the bottom of my twelfth pool lies a stone where the valley carves the name of anyone who passes the great crossings. It has been blank since before I was born. Tonight I went down with a chisel, Sect Master. My hands were not steady. They are always steady.”",
      thought: "I carved his name in water cold enough to numb a saint, and I did not feel the cold at all.",
    },
    {
      band: "late",
      flag: "ms_yunxi_4",
      text: "*A white lotus kept in dew comes up the mountain in an Azure Mist envoy’s cupped hands, with a letter in a hand that slants more than it used to.* “No title fits {realm}, so I will simply write your name. The mist bath pavilion has been lit every evening this week. Come when the sky lets you rest.”",
      thought: "My calm was once as still as winter water, and he has made the whole valley impatient for his footsteps.",
    },
  ],

  mingyue: [
    {
      band: "early",
      text: "*One plucked chord drifts down from the roof tiles as your doors unlatch.* “Mmm, {realm}, darling? On the Crimson river we play a rising mode for a crossing: five notes that climb and never resolve, so the luck has somewhere to go. I played it for you. First patron I’ve had who sounded better than the tune.”",
      thought: "Even at a modest step his qi never strikes one sour note, and I listened for one with professional spite.",
    },
    {
      band: "early",
      text: "*Ming Yue leans in your doorway, a flask of pear wine swinging from its cord.* “Do you know what a lie sounds like, darling? A string tuned a hair flat. Men come out of a breakthrough and tell the whole hall it was easy, and the hall goes flat. You told the steward it was hard. Low C, darling. Perfectly in tune.”",
      thought: "One man in a hundred tells the truth about his own breakthrough, and I keep finding reasons to stand near the one who does.",
    },
    {
      band: "mid",
      text: "*She drifts onto your veranda with the pipa already in her lap.* “I sat outside your door the whole crossing with my fingers over the strings. A songstress can play a deviation back into its channel if she catches it in the first breath, darling. I didn’t need to. I didn’t stop listening either.”",
      thought: "Three hours with my fingers held above the strings, and they ache now, and I would sit there again tonight.",
    },
    {
      band: "mid",
      flag: "ms_mingyue_3",
      text: "*A sheet of notation lies on your pillow, smelling of pear blossom, a line written under the last bar.* “On the boat I grew up on, a girl who broke through was sold for double the next week, so we learnt to hide our crossings inside the music. This one’s written out in full, darling. The first breakthrough song I ever played that nobody paid for.”",
      thought: "Nine years old on Madam Rong’s deck I learnt to swallow my own crossings, and tonight I wrote his out note by note.",
    },
    {
      band: "late",
      text: "*Ming Yue sets her pipa down on the balustrade, which she never does in company.* “Every string in the pavilion rang by itself at your {realm}, {name}. Sympathetic resonance: strike a big enough note and the whole room answers. I’ve spent my life making rooms answer. Tonight I just sat in one and let it.”",
      thought: "For once I have no clever lyric ready, only a wish to be one of the strings that answered.",
    },
    {
      band: "late",
      flag: "ms_mingyue_4",
      text: "“No instruments tonight.” *She slips in beside you and lays her ear against your chest, eyes closed, as if tuning.* “There. Your heartbeat dropped a fourth when you came through; it’s a deeper chord now. Let me learn it properly, darling. I’ll need all night.”",
      thought: "I’ve played for princes and pirates, and the only song I ever wanted to learn by heart is the one under his ribs.",
    },
  ],

  huaqian: [
    {
      band: "early",
      text: "*A dagger pins a square of dark paper to your desk.* “{realm}. Pavilion rule: price doubles each realm.” *Beneath, smaller:* “You’re expensive now. Nobody can afford you.”",
      thought: "Doubled twice since my contract, and the only one still collecting on him is me.",
    },
    {
      band: "early",
      text: "*A dry whisper from the rafters.* “Attempt seventeen. You heard me before the breakthrough settled.” *A beat.* “Breathe through the nose a week. New realm, loud lungs. We listen for that.”",
      thought: "Told him how we hunt a fresh crossing, which is more than I ever told the Pavilion’s own trainees.",
    },
    {
      band: "mid",
      text: "*Hua Qian is suddenly in the chair beside yours.* “Pavilion teaching. Kill a cultivator in his first three days past a realm. Qi unsettled. Best window.” *She lays her knife on the table, hilt towards you.* “Three days. I’m on the roof.”",
      thought: "Three nights on his roof in the rain, and every assassin in the province can count to three.",
    },
    {
      band: "mid",
      flag: "ms_huaqian_3",
      text: "*Three dried plum blossoms in a row on your sill, and a single inked stroke.* “Village custom. One blossom per crossing.” *Nothing for a breath.* “Nobody pressed any for mine. Pressed yours.”",
      thought: "I learnt to press blossoms watching other girls’ mothers do it, and his are the first I ever pressed for anyone.",
    },
    {
      band: "late",
      text: "*Hua Qian lands in front of you, not behind. The first time.* “{realm}. Pavilion struck your name today. Unkillable. Contract closed.” *She sheathes her blade, unhurried.* “Except mine.”",
      thought: "Ten years of contracts, and the only one I ever failed is the only one I mean to keep renewing.",
    },
    {
      band: "late",
      flag: "ms_huaqian_4",
      text: "*Cool fingers at your jaw in the dark.* “Too high for ordinary knives.” *Her mouth by your ear.* “Stopped bringing knives. Mostly.” *Something small and steel clicks onto your side table.* “Habit.”",
      thought: "One more knife on his table, a whole row of them now, and he has never asked me to take one back.",
    },
  ],

  xiewuyou: [
    {
      band: "early",
      text: "*Xie Wuyou snaps his fan shut as you step into the corridor.* “My lord. In the Archive I once charted every recorded breakthrough of the noble houses against their seclusion logs. The favoured ones crossed before they had sat long enough to deserve it. Yours came exactly when the work was done. I find that lovelier than any luck.”",
      thought: "That chart cost me my office and my name, and he is the first man alive to prove the other half of it.",
    },
    {
      band: "early",
      text: "*A weiqi board waits beside your oolong, a single black stone on the centre point.* “The Annals of Ash: ‘A stone on the centre point is either the strongest move or the most foolish; only the end of the game decides.’ Three elders rewrote their plans tonight, my lord. I invented the quotation. The elders are real.”",
      thought: "I have been inventing the Annals for twenty years, and he is the first reader who laughs in the right places.",
    },
    {
      band: "mid",
      text: "*He inclines his head from the window seat, a stone balanced between two fingers.* “A thing worth knowing, my lord: the Alliance sends a congratulatory scroll whenever someone within its borders grows strong enough to merit an elder’s seat. It is how they count them. None came for you. You are, officially, uncounted.” *He smiles.* “Let us keep it so.”",
      thought: "Uncounted is the most dangerous thing a man can be in this world, and my lord wears it like a good coat.",
    },
    {
      band: "mid",
      text: "*A folded dispatch arrives wrapped round an ivory fan-rib.* “{realm} has doubled our leverage overnight. I have drafted two sets of letters to the neighbouring sects: the polite ones and the terrifying ones. Choose. I confess I have already sealed the terrifying ones, in case.”",
      thought: "A strategist waits a lifetime for a hand worthy of the board, and I have found mine and taken the liberty of moving for it.",
    },
    {
      band: "late",
      text: "*Xie Wuyou pours the oolong and, for once, sits with his back to your open door.* “{realm}, my lord. The Annals of Ash have no line grand enough, so I shall write a new chapter. Its first sentence is finished: ‘He did not need Heaven’s help, and it made Heaven nervous.’”",
      thought: "My back is to the door and I have not glanced at it once, which I last managed at eighteen, before I altered an order I should never have touched.",
    },
    {
      band: "late",
      flag: "ms_xiewuyou_4",
      text: "*He bows from the waist with his fan flat against his palm, then straightens with a boy’s grin.* “Brother in ink. Every snare they laid under your feet is cut. Name the province you want turned upside down. The stones are already laid. They always are.”",
      thought: "I signed my oath to him in ink and in blood, and of the two the ink has proved the more binding.",
    },
  ],

  chilian: [
    {
      band: "early",
      text: "*A scarlet talisman unfurls in a puff of hot steam above your desk.* “Oh? {realm} already, boy? In the Gorge we greet a crossing by throwing the climber into the hottest spring; if he complains, he wasn’t ready. I’d have thrown you myself. I’ll wait. I have three centuries of patience and none at all.”",
      thought: "Three hundred years of boredom, and this upstart already has me checking which way the northern steam blows.",
    },
    {
      band: "early",
      text: "*A Gorge rider leaves a clay flask of spring-warmed wine at your gate and gallops off laughing.* “Breakthrough wine, boy: sulphur-spring water and peach, so a climber remembers he’s still made of meat. Tell me what it tastes of to you. If you say ‘wine’, I’ll know you didn’t really try.”",
      thought: "He is far too composed for a boy, and I have begun to suspect the joke is on me.",
    },
    {
      band: "mid",
      needs: ["yunxi"],
      text: "*Red lotus petals drift out of an obsidian tube, still hot to the touch.* “My pools simmered an hour early when you took {realm}, boy, and every lotus turned its face north. The Mist Fairy will have felt it too, and will be pretending she didn’t, in that dreadful calm way of hers. Come and kneel by the steam and tell me which of us you thought of first.”",
      thought: "Yun Xi must be grinding her teeth behind that serene face, which makes his rise twice as sweet.",
    },
    {
      band: "mid",
      text: "*A silk-lined courier box: velvet lotus incense, and one imperious line.* “Gorge law says a demon who crosses a realm owes the Truth Spring one truth. Here is yours, boy: I watched your mountain all night and lost a staring contest with a window. Tell no one. Next visit, pour from closer.”",
      thought: "No man has held my gaze without blinking in three hundred years, and now I can’t even hold my own window’s.",
    },
    {
      band: "late",
      flag: "ms_chilian_2",
      text: "*A crimson war-lantern arrives by demon messenger, humming with heat.* “{realm}, boy. In the Gorge, a demon who climbs this high takes a consort to carry her lantern so she can see where she’s going. I have never needed one. I’m sending you the lantern anyway, {name}. Work out what that means.”",
      thought: "I swore no one would ever tame me, and I have just sent a man my lantern with my own hand.",
    },
    {
      band: "late",
      needs: ["chiyue"],
      text: "*A warm parchment on scarlet wind, the brushwork bold and a little crooked.* “Even the old woman at the top of the stair must have felt that, boy. She climbed this high once and tore the sky doing it. If she writes to you, don’t tell me what she says.” *A blot, then:* “Tell me if she asked about me.”",
      thought: "My grandmother is a subject I never raise, and one man climbing high enough to stand beside her has raised it for me.",
    },
  ],

  zhaolinyu: [
    {
      band: "early",
      text: "*A crisp click of an abacus bead, and Zhao Linyu is in your doorway.* “{realm}. Noted. The Golden Vault prices a cultivator’s credit by realm, ten thousand stones a layer below the core. I’ve raised Cloudpeak’s line to match. Let’s call it… optimism, compounded.”",
      thought: "Every rival house laughed at my early investment, and every one of them is recalculating tonight.",
    },
    {
      band: "early",
      text: "*A gilded box of tea bricks sits on your study corner with an itemised tag.* “My father had a rule: never congratulate a client on a breakthrough until you’ve watched him spend the next month wisely. Item: one box of Silver Needle, unopened. Item: my father’s rule, broken. Total: no charge.”",
      thought: "Ten years since Father died, and this is the first rule of his I’ve broken on purpose and felt glad about.",
    },
    {
      band: "mid",
      text: "*Zhao Linyu taps her ledger against her wrist.* “The boy with the heavenly eye once boasted he could see the price of any treasure under Heaven. I asked him yours. He said, ‘Nothing. The page is blank.’ He meant it as an insult.” *Click.* “I’ve been bidding on blank pages ever since.”",
      thought: "Heaven gave that boy eyes to price everything, and he never once saw what I was looking at across the auction floor.",
    },
    {
      band: "mid",
      text: "*She uncorks a bottle without glancing at the vintage.* “The Metropolis runs a book on breakthroughs, you know: realm futures. Fortunes ride on who climbs by spring. The odds on you reaching {realm} this season were forty to one against.” “I held every slip. Let’s call this the dividend.”",
      thought: "I put the Vault’s spare reserve on forty to one and told no one, and I didn’t check the odds twice.",
    },
    {
      band: "late",
      flag: "ms_zhaolinyu_2",
      text: "*Zhao Linyu closes her ledger and lays both palms flat on your desk.* “I can’t price {realm}. I tried. Every column ran off the page.” *Short sentences now.* “So I stopped. I’m off the clock tonight, {name}. Just me.”",
      thought: "Everything I own has a bid attached to it, except the hours I spend beside him.",
    },
    {
      band: "late",
      minTale: 4,
      text: "*She fastens a gold-thread tassel to your belt with steady fingers: the Golden Vault’s own sigil, given only to partners of the house.* “Three generations, and my family has never issued one to a man who wasn’t blood. Let the guilds rewrite their books. The Vault stands behind its Sovereign. Paid in full.”",
      thought: "I refused every price Heaven wrote for me, and choosing him is the only bargain I never once haggled over.",
    },
  ],

  liuqing: [
    {
      band: "early",
      text: "*An orchid-scented slip falls out of your sleeve as you step from seclusion; you have no idea when she put it there.* “{realm} already, patron? Harbour gossips pay well for the hour of a crossing. Shall we say… I sold the wrong hour to three of them, and the right one to nobody? Mm.”",
      thought: "He climbs quietly, the way clever people do when they mean to own the room.",
    },
    {
      band: "early",
      text: "*Liu Qing hums from the lantern rail.* “Jade Pavilion manners, patron: a lantern in the window for each layer a regular climbs, so his rivals can see whom he drinks with. Three questions. Did you plan the entrance? Did you know I’d be watching? And shall I light yours?”",
      thought: "Most patrons buy noise, and he commands stillness without spending a copper, and I mean to learn how.",
    },
    {
      band: "mid",
      text: "*Liu Qing pours only after you nod.* “A broker’s rule, my dear: every breakthrough sells three secrets. Who saw it, who feared it, who lied about seeing it. I have all three for {realm}. Shall we say I’ll give them to you for nothing? I’m told that’s bad business.”",
      thought: "I bought my freedom with other men’s secrets, and I keep handing him mine for nothing.",
    },
    {
      band: "mid",
      flag: "ms_liuqing_4",
      text: "*A lantern-shaped wax seal breaks on a note in looping script.* “I closed the parlour early. A {realm} breakthrough deserves wine poured by someone who knows exactly what you’re hiding, and likes it. No guests tonight, my dear. Only the one.”",
      thought: "Twenty-two years since I was sold, and I still close a door only for someone I have chosen.",
    },
    {
      band: "late",
      text: "*Liu Qing waits in the hour after the last lamp dies, her double meanings set aside like jewellery.* “When I bought my contract the clerk wrote ‘freed woman, no realm of note’. I kept that paper. I took it out tonight and laughed at it, {name}. You climbed to {realm} and I still get to be the one who pours.”",
      thought: "Freed woman, no realm of note, and the most powerful man in the provinces asks me how my day went.",
    },
    {
      band: "late",
      flag: "ms_liuqing_4",
      text: "*She presses a warm kiss to the inside of your wrist and laughs softly.* “Every court from the Harbour to the clouds is whispering your name. Let them guess. I know three things they don’t: you hum when you read, you sleep on the left, and your hands are gentle.” *A hum.* “I’m keeping all three.”",
      thought: "All those years guarding my heart, and he simply walked past the lanterns without forcing a single lock.",
    },
  ],

  baizhan: [
    {
      band: "early",
      text: "*Bai Zhan nods once from the courtyard bench, spear upright by his boot.* “{realm}, Captain. Caravan law: a guard who makes rank drinks first from the front wagon’s water.” *He holds out his canteen.* “Road’s long. You’re making good time.”",
      thought: "First water goes to whoever earned the front, and nobody on this mountain earned it like him.",
    },
    {
      band: "early",
      text: "*Two journey cakes and a canteen sit on the stone step.* “Seven-pass habit, Captain. Man crosses the snow line his first time, the caravan ties a red cord on the marker stone.” *He nods at the gatepost: a red cord, new.* “Close enough.”",
      thought: "Tied it myself before dawn, with the knot my brother taught me, and I hadn’t tied it since the Iron Gate.",
    },
    {
      band: "mid",
      text: "*He tests the balance of his spear and grunts.* “Felt {realm} roll across the stables, Captain. Mules didn’t bolt. Pricked their ears.” *A nod.* “Old drovers say a beast knows a steady hand before a man does.”",
      thought: "Seven passes and one bankruptcy, and I never stood beside steel this true.",
    },
    {
      band: "mid",
      flag: "bond_baizhan_complete",
      text: "*Bai Zhan grips your shoulder once, hard, and holds out a folded paper.* “Wrote it myself. You taught me the letters.” *Four words in a careful, blocky hand:* ‘Good climb. Your brother.’ “Road’s still long. I walk point.”",
      thought: "Four words took me an evening and two brushes, and I’d write them again at every crossing.",
    },
    {
      band: "late",
      flag: "bond_baizhan_complete",
      minTale: 3,
      text: "*The caravan captain stands bareheaded in the settling wind and studies the cleared sky the way he reads a pass before a crossing.* “{realm}. Furthest pass I ever saw a man reach, Brother. Caravans have a name for a road that high: no more stones, because nobody’s up there to stack them.” *He nods.* “I’ll stack one anyway.”",
      thought: "I thought my road ended on a bandit ridge, and here I am stacking stones where no caravan has ever been.",
    },
    {
      band: "late",
      flag: "bond_baizhan_complete",
      text: "*He pours two tin mugs of hot tea by the gate brazier and hands you the fuller one.* “Road rule: first watch after a hard climb goes to the man who didn’t climb.” *He sits facing the road.* “Rest your legs, Brother. I have it.”",
      thought: "He took the fuller mug; I filled them both the same and only said that one was fuller.",
    },
  ],

  fengzhi: [
    {
      band: "early",
      text: "*A jade-sealed dispatch from the Metropolis, the script cool and exact.* “Entered in Our ledgers: Cloudpeak’s {realm}. The Metropolis taxes the breakthroughs of foreign lords at one stone a layer, to discourage ambition near Our walls. Yours is waived. We wish to encourage it.”",
      thought: "I waived a tax for the first time in eight years of exile, and my treasurer looked at me as though I had grown a second head.",
    },
    {
      band: "early",
      text: "*A velvet pouch by harbour post: two smooth weiqi stones and a crisp note.* “One stone for your crossing; one for the move you have not shown Us yet. My tutor in the old palace gave a stone for every realm his pupils reached. He gave me nine before they exiled me. You now hold two of them. Do not bore me on the next.”",
      thought: "Nine stones carried out of a palace in a sleeve, and I have just sent two of them to a man who has not yet asked for anything.",
    },
    {
      band: "mid",
      text: "*A gilded scroll by spire-hawk, smelling of cedar and tariff ink.* “Our harbour bells rang unbidden when you claimed {realm}. We had the magistrates announce a tide signal. The old court astrologers would have called it an omen of a rival throne and had the bell-ringer flogged. I had him paid.”",
      thought: "I dropped the royal plural on the last line without meaning to, and I will not bother rewriting it.",
    },
    {
      band: "mid",
      text: "*An envoy bows at your gate with an ivory star-chart and a slip under the imperial ribbon.* “Your {realm} has made three greedy clans polite to Our envoys overnight. The board for our rematch has stood in the observatory six days, Sovereign. My ministers walk round it. I have told them it is a matter of state. It is.”",
      thought: "Six days the stones have sat untouched, and I have dusted them myself each evening like a fool.",
    },
    {
      band: "late",
      text: "*A missive sealed twice with her jade signet, the hand unusually loose.* “My mother told me, the winter she died, that a ruler may rejoice in another’s rise only when she has nothing to lose by it. I have a great deal to lose, {name}, and I am rejoicing anyway. I dismissed my ministers so that I could do it in private.”",
      thought: "Mother would have called it poor statecraft, and she would have been right, and I would not change a word.",
    },
    {
      band: "late",
      flag: "ms_fengzhi_3",
      text: "*A lacquered box from the Metropolis: one golden hairpin, loose, on a folded letter.* “It is decreed that no courier can carry what I wish to say about {realm}. So I am not sending one. I am sending the pin that keeps my hair up. Bring it back to the observatory yourself.”",
      thought: "Let the court keep its brittle crowns; I would rather he took my hair down.",
    },
  ],

  yaoling: [
    {
      band: "early",
      text: "*Yao Ling bounces up the steps barefoot with a jar of morning dew.* “Mm-hm! I knew before you did, Sunlight! The mint by your wall leaned toward your room at sunrise. Plants always know a crossing first; you all go warm at the roots, like spring coming up from underneath!”",
      thought: "Three hundred springs I have watched things sprout, and he still grows faster than bamboo after rain.",
    },
    {
      band: "early",
      text: "*Three spirit-leaves on your threshold, arranged like a grin.* “Leaf one for stepping up, leaf two for not scorching your roots! Leaf three is a secret: my first realm was the morning I grew hands. I was so surprised I fell into the stream. You didn’t fall into anything. Show-off!”",
      thought: "I told him about the stream and the hands, and the bamboo heard, and now they’ll never stop giggling.",
    },
    {
      band: "mid",
      text: "*She hurries over smudging pollen on your cuff, then stops, suddenly old.* “When I was a sprout this valley was a swamp, and alchemists came through it hunting spirits like me. They said one of us made a whole Golden Core.” *Bright again at once:* “You made yours by yourself! Nobody got boiled! Mm-hm!”",
      thought: "I have hidden from cauldrons since this valley was a swamp, and his is the first core I was ever glad to see.",
    },
    {
      band: "mid",
      text: "*A basket of dew-glazed spirit berries, with a border of leaves drawn round the note.* “The terrace herbs are singing about {realm}. That’s not a figure of speech! The old ginseng told the wolfsbane, and the wolfsbane is a terrible gossip. Eat two berries right now. Growing tall takes good soil, Sunlight!”",
      thought: "Everyone calls him fearsome, and even the wolfsbane only says nice things about him.",
    },
    {
      band: "late",
      text: "*Yao Ling stands barefoot among lotuses that have opened at midnight, out of season.* “Look what you did, Sunlight. Every sleeping seed on the mountain woke for your {realm}. An old root like me can hear them: they’re asking whose sun this is.” *She grins.* “I told them. Yours.”",
      thought: "I only ever bloomed when it was safe, and tonight I bloomed just because he was there.",
    },
    {
      band: "late",
      minTale: 4,
      flag: "ms_yaoling_4",
      text: "*She tucks a cool sprig behind your ear and grins without a trace of shyness.* “Grove law! When one tree outgrows the rest, the grove plants a seed right beside it, so it’s never alone at the top. You touched {realm} and still bent down so I could reach. Stay in the grove tonight; the bamboo promised not to peek!”",
      thought: "However high his branches climb, my roots are already tangled round his.",
    },
  ],

  xiuyin: [
    {
      band: "early",
      text: "*Xiu Yin pauses in the bamboo corridor with her jade flute.* “Your {realm} balanced three stray eddies in the courtyard array. In formation theory a cultivator is only… an array that breathes. Yours closed with no remainder. Lovely… efficient, I mean. Mm.”",
      thought: "I corrected myself out loud and he smiled, which I will be thinking about for the rest of the week.",
    },
    {
      band: "early",
      text: "*A slip of formation paper beside your teacup, two tiny ink chimes drawn in the corner.* “My teacher said each realm adds one line to the array a person is. Mine has four lines. Yours… I tried to draw it. There is a blank where the lines ought to start. I noted it. For study.”",
      thought: "Three years in the Mist Pavilion drawing other people’s lines, and his blank is the only one I can’t stop looking at.",
    },
    {
      band: "mid",
      text: "*She steps out of the mist pavilion, eyes widening at the Spirit Vein.* “{realm} added a harmonic to the Vein I didn’t think possible: a fifth above the root. Formation masters call it the guest note, because it belongs to someone else. Would you… stay while I trace it?”",
      thought: "The guest note is meant to belong to a visitor, and he lives here, so I have no idea what to call it.",
    },
    {
      band: "mid",
      text: "*A flute note hangs in the rain; a folded chart slides under your sill.* “I recalibrated the west lanterns so they won’t shatter next time. Also… my teacher’s last array had a fault at the core-line, the one the tribunal condemned him for. It wasn’t a fault. I can prove it now. From yours.”",
      thought: "Three years I couldn’t look at his last array, and tonight I traced it again because of a man who breathes in the same key.",
    },
    {
      band: "late",
      text: "*Xiu Yin lowers her flute and catches the hem of your sleeve.* “Every formation on Cloudpeak sang one chord when you reached {realm}. Not a harmony: one note, held. The old texts say that happens only when an array’s maker stands inside it. I think the mountain thinks you made it, {name}.”",
      thought: "The mountain answered him the way an array answers its maker, and I wrote it in my notes and then hid the notes.",
    },
    {
      band: "late",
      flag: "ms_xiuyin_2",
      text: "*She stands with you in the rain on the bamboo walk, flute put away, voice steady at last.* “I’ve stopped trying to map your ceiling. {realm} is past geometry. So I’ll do the other thing formation scholars are taught when an array can’t be read.” *She leans her head on your shoulder.* “Listen. Mm.”",
      thought: "No line I could draw is clean enough for this, so I let my head rest where it wanted and drew nothing at all.",
    },
  ],

  guwen: [
    {
      band: "early",
      text: "*Gu Wen catches your wrist on the herb path before you can greet him.* “Hm. Steady beat, clear channels, mild heat. My folio, chapter nine: ‘For a month past a realm, the body lies about how well it is.’ Two cups of water, no heavy wine, Patient. I’ll be checking whether you lie.”",
      thought: "Few cultivators climb without bruising their own veins, and examining him is the most restful part of my day.",
    },
    {
      band: "early",
      text: "*A paper packet of bitter tonic sits beside one line from his folio.* “Your crossing shook two jars off my shelf. I once treated a prince who broke through on an emperor’s pills; he bled from the ears for a week. These are mine. They taste worse and they work. Bill paid if you let me take your pulse at dusk.”",
      thought: "He actually listens to medical advice half the time, which puts him well ahead of every prince I ever treated.",
    },
    {
      band: "mid",
      flag: "ms_guwen_4",
      text: "*He adjusts his spectacles over an annotated ledger.* “{realm}. My folio says rapid ascents invite qi deviation. Your meridians missed that lecture, Brother.” *Hm.* “I taught a boy once who climbed faster than you. Heaven fed him. You I watched eat porridge.”",
      thought: "I taught Qingyang everything I knew, and Heaven taught him to skip the porridge, and I will never stop grieving the difference.",
    },
    {
      band: "mid",
      text: "*Gu Wen slides a cup of bitter tea across the clinic table.* “Hm. Felt that from the apothecary. No blight in it, no haste. Field medic’s rule: the man who walks out of a breakthrough asking after someone else did it right. You asked after the cook’s hand.” *He picks up his brush.* “Sit. I’m updating your chart.”",
      thought: "He asked about the cook’s burnt hand before his own pulse, and I wrote that down in red.",
    },
    {
      band: "late",
      flag: "ms_guwen_4",
      text: "*The physician lays down his brush and sets two fingers to the side of your throat, unhurried and solemn.* “{realm}. A deep river under winter ice, Brother. The old physicians called it the sleeping-dragon pulse; I took it for a myth for flattering emperors. My folio has no chapter for this. I am glad I lived to write one.”",
      thought: "I wrote it in the folio, then wrote brother beside it, in the margin, where patients never look.",
    },
    {
      band: "late",
      flag: "ms_guwen_4",
      text: "*Gu Wen raises his teacup in a rare, unmistakable smile.* “My oldest patients slept easier once your aura settled over the peak. That’s not sentiment, Brother; it’s a recorded effect, past a certain height. Keep yourself whole. I refuse to mend legends at midnight.”",
      thought: "Midnight legends: I have the bandages ready anyway, and he knows, and he will pretend he doesn’t.",
    },
  ],

  xuanji: [
    {
      band: "early",
      text: "*A bamboo-scented letter by Sanctuary courier, with a tin of late-harvest tea.* “Mm. In the Sanctuary we greet a crossing with the second steeping of the year’s last tea, young man: the first is for the boast, the second for the truth. Drink the second, and tell me what it says.”",
      thought: "He moves with the patience of someone who has already outlived a dynasty or two, and I mean to find out how many.",
    },
    {
      band: "early",
      text: "*An emerald ribbon ties a phial of spring-water from the Sanctuary.* “My attendant heard of your bells on the ridge road and dropped her tray. Water from the Spring Heart, young man; it steadies a new realm. My husband drank it before each of his. He was always too quick. You are not.”",
      thought: "I have not sent Spring Heart water to anyone since the year I buried him, and I did not think of it until the phial was sealed.",
    },
    {
      band: "mid",
      text: "*Spirit peaches, still warm from the Sanctuary’s south wall, and a note in her unhurried hand.* “The oldest carp in my pools rose when you reached {realm}, young man. The gardeners say the carp rise only for the third great crossing of a cultivator’s life. I have counted yours. That is not your third. Mm. We’ll see.”",
      thought: "Two centuries of quiet taught me how to wait, and now I have taken up counting carp.",
    },
    {
      band: "mid",
      text: "*Pressed bamboo leaves tumble from a waxed scroll.* “{realm} sits on your shoulders far too comfortably for your supposed age. I asked you once how old you were, and you poured me tea instead of answering. I have learnt the trick from you, young man, and I am using it now: come and sit by my kettle.”",
      thought: "If the Sanctuary elders call my fondness a scandal, they are welcome to watch me pour him another cup.",
    },
    {
      band: "late",
      text: "*A jade boat-token by senior envoy, wrapped in emerald silk.* “When {realm} broke across the clouds, every warm spring in my domain sang like a tuned bowl. The last time they sang was the morning my husband was tried. I was afraid to listen. Tonight I opened every window.”",
      thought: "I buried a husband and two generations of friends, and I never thought the springs would sing for something glad again.",
    },
    {
      band: "late",
      flag: "ms_xuanji_4",
      text: "*A letter sealed with her widow’s ring reaches your hall before dawn.* “No more pretending haste is beneath me. Come to the springs as soon as your sky settles. I shall pour the tea and let it go cold. You know what that means by now.”",
      thought: "I sealed it with the ring, and the ring did not feel heavy on my hand.",
    },
  ],

  qinshuang: [
    {
      band: "early",
      text: "*Sparks crackle off Qin Shuang’s scabbard as she plants herself on your veranda.* “{realm}?! That doesn’t count, I was halfway through morning drills! Qin clan rule: whoever breaks through owes the clan a bout the same day, to prove it’s real. Get your blade!”",
      thought: "Every time he jumps ahead my fingers itch to chase him until the thunder answers.",
    },
    {
      band: "early",
      text: "*Two skewers of spicy mutton are shoved into your hand; she won’t look at you.* “Breakthroughs burn strength and I won’t beat a hungry rival. Also, lightning hit me at seven and I woke up with my first thread of qi. Everyone called it luck. It hurt. Eat!”",
      thought: "Nobody hears about the lightning, ever, and I blame the charcoal smoke for him hearing it.",
    },
    {
      band: "mid",
      text: "*Qin Shuang hefts her thunder-sabre onto one shoulder, ears pink.* “{realm}! Fine! My tally: forty-one losses to my cousin, eleven to you, none to anybody who climbed honestly. That makes you the only one I’m allowed to be properly angry at!”",
      thought: "Forty-one to a cheat and eleven to him, and only the eleven ever made me better.",
    },
    {
      band: "mid",
      text: "*A wooden tally-stick lands on your bench with one fresh notch cut deep.* “That’s yours. Frostveil sabre houses notch a stick for every crossing they witness, and burn it at your funeral so the smoke remembers.” *She scowls.* “So don’t die. I’m not wasting a good stick.”",
      thought: "I started his stick the day I arrived and lied that I found it, and it already has more notches than mine.",
    },
    {
      band: "late",
      flag: "ms_qinshuang_3",
      text: "*Qin Shuang rests her hand on her sabre and leaves the blade where it is.* “The storm over Cloudpeak answered your {realm}. My scar went warm, the lightning one. It’s only ever done that near my cousin, and he was cheating.” *Quietly:* “You weren’t. Stay level with me, {name}. Alright?”",
      thought: "I came here for a rival to topple and found the only person I never want out of my sight.",
    },
    {
      band: "late",
      minTale: 4,
      text: "*She steps up under your eaves, chin high.* “{realm}! Let every clan in Frostveil chew on that! No speeches tonight: one bout, then skewers by the brazier. Forty-two, if I win.” *A fierce grin.* “Forty-two’s the best number. You know why.”",
      thought: "Let Heaven thunder all it likes; standing shoulder to shoulder with him feels like owning the storm.",
    },
  ],

  yingxue: [
    {
      band: "early",
      text: "*Ying Xue sniffs the morning air on your porch and drops a dressed pheasant on the threshold.* “Wind’s turned round you, Big Cat. Tracker’s lore: a man who just crossed smells of struck flint for a day. Every beast in the hills knows it. Roast that before they come asking.”",
      thought: "A hunter who grows quietly is always deadlier than the ones howling on the ridge.",
    },
    {
      band: "early",
      text: "*A clay jug of mulled wine by your brazier, charcoal tallies down its neck.* “Frostveil rangers drink one cup per realm the night they cross, so the cold can’t get into the new channels. You’re south. Still.” *She doesn’t explain the tallies.*",
      thought: "The marks are every crossing of mine since the tomb, and I put them on his jug without deciding to.",
    },
    {
      band: "mid",
      text: "*She shrugs off her wolf-fur cloak by your hearth and sits on it, cross-legged, nearer to you than to the flames.* “{realm} put every wolf on the north ridge on its belly. Practical, sitting here. You’re running warmer than the fire.” *Sniff.* “In the star-tombs, the very old dead burn warm like that. Didn’t think the living could.”",
      thought: "Three tombs couldn’t rattle my pulse, and one hearth with him beside it manages it every night.",
    },
    {
      band: "mid",
      text: "*Two iron tracking-pins fix a scrap of birch bark to your doorpost.* “Three rival scouts went south the moment you hit {realm}. Saved me arrows. Marked which way, in case.” *Beneath, her rough tracker’s glyph for ‘den, safe’.*",
      thought: "I’ve marked a hundred caves ‘den, unsafe’, and his door is the first I ever marked the other way.",
    },
    {
      band: "late",
      text: "*Ying Xue kneels to brush the snow from her boots, then looks up.* “{realm}, Big Cat. I walked out of three tombs that killed everyone else. Thought that was the hardest climbing a living thing could do.” *She stands.* “Wrong. Point. I’ll hunt it.”",
      thought: "I walked out of tombs alone all my life, and now I’d follow his tracks off the edge of the sky.",
    },
    {
      band: "late",
      flag: "ms_yingxue_4",
      text: "*She drapes half her wolf-pelt over your knees by the fire without a word wasted.* “Sky’s quiet. You climbed higher than anything I ever tracked, {name}.” *She shifts closer under the pelt.* “Don’t say thank you. I don’t. Share the warmth.”",
      thought: "Gratitude never sat right on my tongue, so keeping his side of the pelt warm will have to say it for me.",
    },
  ],

  yanfeiyan: [
    {
      band: "early",
      text: "*Yan Feiyan sets a warm steamed bun on your parapet.* “{realm}, My Lord. Iron Legion custom: an officer who climbs a realm eats last for a week, so the men see the climb cost him and not them. Eat this one first. Then start.”",
      thought: "The bun was meant for me, and he needed it more. Noted.",
    },
    {
      band: "early",
      text: "*The marshal snaps a camp salute at the barracks arch.* “Clean crossing, My Lord. The banner poles hummed. In the legion we measured morale in millet, how much of his ration a man would give up to stand his watch. Half a measure up tonight. Carry on.”",
      thought: "Half a measure; I have marched men on less, and buried some of them.",
    },
    {
      band: "mid",
      text: "*He stands at the granary ledger, scarred knuckles on his belt.* “{realm} rolled over the stockade, My Lord. Two hundred veterans stopped sharpening to grin. Nineteen days into the Iron Gate, a grin cost a man a day’s ration. I’d forgotten what they’re worth when they’re free.”",
      thought: "Eight hundred of my three thousand never walked out of the Iron Gate, and under his banner I mean to bring every grin home.",
    },
    {
      band: "mid",
      flag: "bond_yanfeiyan_complete",
      text: "*Yan Feiyan hands you a dented tin cup of hot millet broth.* “Noted: {realm}, no broken formation, no lost breath. Drink, Brother. Legion custom for a commander’s crossing was one new thread sewn into the banner. Ours is rewoven now. I put the thread in myself.”",
      thought: "Twenty years I watched soft nobles spend soldiers like copper, and now I sew thread for a man who counts them.",
    },
    {
      band: "late",
      flag: "bond_yanfeiyan_complete",
      text: "*The veteran stands under the blood-red banner as the light goes, voice hoarse.* “{realm}, Brother. Every sentry stood taller when the clouds parted.” *He clears his throat.* “Three thousand names I carry. Said them tonight, the way I do. Then I said yours, at the end, because it belongs with them.”",
      thought: "Three thousand names, and tonight I finally believe the living have a wall that won’t fall.",
    },
    {
      band: "late",
      flag: "bond_yanfeiyan_complete",
      text: "*He sets two bowls of steaming rice and braised ribs on the camp crate between you.* “Whole province heard you step into {realm}. Eat every grain, Brother. Somebody has to keep the order of things.” *He waits until you lift your chopsticks before he lifts his.*",
      thought: "Rations before heaven, and the commander eats first, or I don’t eat at all.",
    },
  ],

  lengshuang: [
    {
      band: "early",
      text: "*A frost-rimmed courier tube splits open on your table and chills the wood.* “Our scouts reported your {realm} before midday. In Frostveil a crossing is not spoken of until the next snowfall, lest the cold hear and grow jealous. It has not snowed. We have therefore said nothing. That is all.”",
      thought: "I rewrote that letter twice so it would not sound as though I had been watching the southern ridge.",
    },
    {
      band: "early",
      text: "*A silver ice-seal breaks on three spare sentences.* “Adequate discipline: your aura reached {realm} without bluster, which is rare in southern lords. Our late uncles held a feast for every layer they gained; there were a great many feasts and very little gain. Continue.”",
      thought: "Three uncles and a hundred feasts, and not one of them climbed as quietly as this man does in a morning.",
    },
    {
      band: "mid",
      needs: ["yingxue"],
      text: "*A northern falcon lands on your parapet carrying a glacial cylinder tied in white silk.* “We are told you have entered {realm}. Our ranger, who does not explain herself, came in from the cold and laid a dead hare on the council table. We understood her perfectly.”",
      thought: "Ying Xue saw me smiling at the snow this morning, which means she will be sweeping the courtyard tomorrow.",
    },
    {
      band: "mid",
      text: "*A letter in restrained ink from the Ice Palace, with a carved frost-jade token.* “Your {realm} puts you beyond the almanac’s prophecies, Sovereign. Old Dou, who has cooked for fifty winters of this court and approved of none of it, asked after you by name. He has never asked after anyone. Do not let it go to your head.”",
      thought: "Old Dou sent chestnuts south with the courier and I pretended not to see, which is a kind of royal decree.",
    },
    {
      band: "late",
      flag: "ms_lengshuang_4",
      text: "*A royal rider brings a cedar casket: inside, a small iron key, warm to the touch, and a short note.* “The northern sky split into starlight at your {realm}, {name}. You have entered the warm room as my guest. This makes you something other than a guest. Come north when you can. It is already lit.”",
      thought: "Queen Leng Yuhan cut that door three hundred years ago, and I am the first of her line to have a second key made.",
    },
    {
      band: "late",
      text: "*Snowflakes drift from an unsealed royal missive.* “Two thrones rarely answer one another across leagues of ice, yet mine answered your {realm}. Frostveil has a word for a ruler whose crossing is felt in a neighbour’s court: winter-kin. It has not been said of anyone in four reigns. Stand tall, Sovereign. I am watching.”",
      thought: "I am watching, I wrote, meaning a warning, and he will read it the other way, and he will be right.",
    },
  ],

  duguxue: [
    {
      band: "early",
      text: "*Dugu Xue grins over a nicked blade and tosses you a clay jar of raw sorghum.* “{realm}! Ha! In the Tomb, a child who crossed got her first real edge instead of a stick. I got mine at eight. Drink, then let me find out what yours is.”",
      thought: "His stance gets cleaner every time he climbs, which means I finally have someone who won’t break.",
    },
    {
      band: "early",
      text: "*A whetstone thumps onto your stone rail beside a rough charcoal slash.* “Tomb gave a whetstone to whoever came out of a crossing still standing. I’ve got eleven.” *She taps it.* “Now you’ve got one. Keep the edge.”",
      thought: "Eleven whetstones in my pack, and I just gave away the one I liked best.",
    },
    {
      band: "mid",
      text: "*She hops down from the arena wall, eyes bright.* “Tomb rule: pass the core, name your sword. Most of us named them after whoever didn’t come out.” *She pats the hilt.* “Mine’s still nameless. Thought you should know why. Ten bouts.”",
      thought: "Every name I knew was buried, so I never gave the blade one, and lately I think I am waiting for a living one.",
    },
    {
      band: "mid",
      text: "*Dugu Xue hooks two fingers in your collar and looks you over like forged steel.* “No cracks. My smith says you find a flaw by ear: tap the blade, and a bad one buzzes instead of ringing.” *She flicks your breastbone.* “You ring. Stay out here after the bouts. Jar’s half full.”",
      thought: "I never ask anyone for company, and sitting beside him with a shared jar beats every quiet night the Tomb taught me.",
    },
    {
      band: "late",
      text: "*She plants her scarred blade in the flagstones and laughs up at the clearing sky.* “By the Tomb! {realm}! Heaven wrote me as a war-god’s sword-wife, and you just climbed past every page it had for me. Come on. Let’s see if any edge alive can match us now!”",
      thought: "The Tomb kept a hundred swords and gave back one girl, and beside him I feel as if the whole blade-house came out with me.",
    },
    {
      band: "late",
      flag: "ms_duguxue_2",
      text: "*Dugu Xue knocks her brow against your shoulder, once, and doesn’t move away.* “Stronger than every legend they tried to chain me to. Don’t go soft up there, {name}.” *Lower:* “I’m not done chasing you. Don’t you dare let me catch up.”",
      thought: "Winning was the only thing the Tomb let us keep, and now I’d rather keep him across from me, losing or not.",
    },
  ],

  yanming: [
    {
      band: "early",
      text: "*Yan Ming laughs loud enough to rattle the forge shutters.* “{realm} already, Sovereign! Smith’s saying: a blade isn’t a blade till its first quench, and a cultivator isn’t one till his first crossing hisses. Grab an ale and tell me whether yours hissed.”",
      thought: "He came out of seclusion smelling like a fresh quench, and I’ve been grinning at my anvil ever since.",
    },
    {
      band: "early",
      text: "*A cooled horseshoe on your step, still smelling of the anvil, a scrawl chalked across it.* “Furnace Town rings its bell once for every crossing in town. The bell’s cracked. Rings anyway. Rang it for you. Half the street came out asking who. Told them: someone worth the crack.”",
      thought: "Twelve cracks in that old bell, and I’d never rung it for anyone who didn’t live on our street.",
    },
    {
      band: "mid",
      minTale: 3,
      text: "*She rests heat-flushed forearms on your desk.* “Sit still. Smith’s inspection.” *She runs a thumb along your collarbone like a fold line.* “Ever since the halberd dream I check everything for the hidden crack. You haven’t got one. Rude of you.”",
      thought: "I dream of a weapon that burns a town, and I wake and check him for flaws instead, and that’s the better habit.",
    },
    {
      band: "mid",
      text: "*She wipes soot across her cheek and squints at you as if sighting down a blade.* “Second temper, that’s what you’ve got now, Sovereign. The first makes steel hard. The second makes it tough, so it bends instead of snapping. Most smiths skip it; it’s slow.” *A big grin.* “You didn’t.”",
      thought: "Half the province’s sabres went out of my forge with one temper, and he’s the first thing I’ve seen take two properly.",
    },
    {
      band: "late",
      minTale: 4,
      text: "*Yan Ming stands barefoot by the cooling trough, her big laugh gone soft.* “{realm}, {name}. The town bell rang all by itself tonight, and it didn’t crack. First time in a hundred years. Folk are saying it’s you. I’m saying it too.”",
      thought: "I said his name instead of Sovereign, and my voice did that wobble I only get when the furnace runs too hot.",
    },
    {
      band: "late",
      flag: "ms_yanming_4",
      text: "*She catches both your hands and thumbs the calluses on your palms.* “Not a flaw in the fold. Smith’s last custom, Sovereign: when a blade’s finished, it sleeps one night by the hearth, so it knows where home is. Come and lean against mine.”",
      thought: "Even legendary steel wants a warm night by the coals, and I’m done pretending this one isn’t mine.",
    },
  ],

  tieshan: [
    {
      band: "early",
      text: "*Tie Shan sets a bowl of stew on your step and says nothing until you’ve eaten half.* “{realm}. Wall-builders say a new course of stone needs a day to set before you load it. Rest a day, Sect Master. Then load it.”",
      thought: "Stew for twenty, and he ate it like one of the twenty, which is the right way.",
    },
    {
      band: "early",
      text: "*A cleaned mortar trowel has been left by your door.* “Lava walls in the Wastes go up a layer at a time,” *he says, when you find him,* “each one poured hot on the last before it cools. Let one cool and the wall splits. You never let yours cool.” *A nod.* “Good wall.”",
      thought: "Good wall is the best thing I know how to say, and he heard every word of it.",
    },
    {
      band: "mid",
      flag: "ms_tieshan_4",
      text: "*He sets down his hammer, which he does only when he means to say something.* “{realm}, little brother. Heaven wrote the day I die shielding a war-god. I’ve been counting down to it. Stopped tonight.” *He picks the hammer up again.* “Didn’t seem worth the arithmetic any more.”",
      thought: "Thirty years of holding one wall or another, and for the first time I can’t see the day it falls.",
    },
    {
      band: "mid",
      text: "*Tie Shan is at the gate when you come down, a pot of millet porridge under one arm.* “Iron Mountain way. Man climbs a realm, his shield-mates feed him at the gate, so his first steps out are toward home.” *He hands you the spoon.* “I’m your shield-mate. Eat.”",
      thought: "I held a breach alone three days so a forge town could run, and I’d sooner hold this gate with a spoon.",
    },
    {
      band: "late",
      flag: "ms_tieshan_4",
      text: "*Tie Shan stands the night watch on the gate in full plate, which he has not worn since the Wastes.* “Old wall-guard custom, little brother. When your lord passes a height nobody’s seen, you stand watch in your best iron so the mountain knows he’s guarded.” *A pause.* “Still fits. Barely.”",
      thought: "The breastplate pinched and I stood in it till dawn, smiling like a fool under the visor where nobody could see.",
    },
    {
      band: "late",
      flag: "ms_tieshan_4",
      text: "*Two bowls of beef stew on the crate, the bigger portion pushed your way.* “{realm}. Higher than any wall I ever built, little brother.” *He eats in silence, then:* “Food’s love. You know that. Clean the bowl.”",
      thought: "I never had a little brother to cook for, and now I’ve one who climbs past the sky and still comes home hungry.",
    },
  ],

  fengling: [
    {
      band: "early",
      text: "*A war-horn messenger gallops through the arch with a captured tassel and a shouted message.* “From the War-Queen: {realm}, eh? In the banners we toast a crossing with the vinegar ration, so nobody gets ideas. You get the good wine. Don’t get ideas.”",
      thought: "Twelve banners, and I’ve never once broken out the good jar for anyone who wasn’t bleeding.",
    },
    {
      band: "early",
      text: "*A bundle of red-fletched arrows arrives with a note tied round the shafts.* “Camp-follower’s custom! My mother’s wagon gave a red-fletched arrow to any soldier who climbed a realm, so the archers knew to cover him while he was new. Keep them. You’re new. I like covering you.”",
      thought: "Mother fletched those by firelight for men who never learnt her name, and I just sent hers south with mine.",
    },
    {
      band: "mid",
      needs: ["lengshuang"],
      text: "*Her letter is read aloud at your gate by a sergeant with a voice like a rockslide.* “Twelve banners snapped north when you crossed into {realm}! Even the baggage train cheered! The Ice Queen will send you three sentences and a glare. I’m sending a feast. Get down to the Wastes before my ale goes flat!”",
      thought: "Leng Shuang will have written ‘adequate’, and I’ll have outbid her with a roast boar, which is how sieges are won.",
    },
    {
      band: "mid",
      text: "*A banner-runner kneels at your gate holding up a strip of black cloth.* “From the War-Queen: when an ally’s commander makes a great crossing, the oldest banner in the host sends him a thread from its hem. Ours is from the first banner I ever took, at seventeen. It’s scorched. So am I. Wear it.”",
      thought: "I cut that thread with my own knife, and the whole camp pretended not to watch.",
    },
    {
      band: "late",
      text: "*A drumroll from the valley road, then a herald with a sealed scroll.* “Banner law: a commander who outranks the queen must be challenged or saluted within the month. We have done the arithmetic on {realm}. We are saluting. Do not get used to it.”",
      thought: "Heaven scheduled my surrender to a war-god, and the only man I’d kneel for has never once asked.",
    },
    {
      band: "late",
      flag: "ms_fengling_4",
      text: "*A tiger pelt arrives rolled on a pack mule, a note pinned in the fur.* “For the divan. You know the one. Banner law gives the best pelt in the host to whoever climbs highest; that’s been me for ten years, and I’ve no better use for it than you lying on it. Come and besiege me.”",
      thought: "I court the way I besiege, drums and all, and this time I’m the one hoping the gate gives.",
    },
  ],

  meiying: [
    {
      band: "early",
      text: "*A paper fox folds itself up on your desk and yawns.* “{realm}, darling liar? When a fox cub climbs a realm she grows a new whisker, and must hide it a month or the hunters will know. I’ve brought you a hat. You’ll look ridiculous. That is the point.”",
      thought: "Nine hundred years of hiding whiskers, and the first creature I ever wanted to hide one for is a man.",
    },
    {
      band: "early",
      text: "*Fox-fire flickers in your teapot; the tea tastes of plum.* “I’ve watched every kind of breakthrough, little villain. Emperors make speeches. Saints weep. Heroes find a ring. You came out and asked what was for supper.” *A long, pleased sigh.* “It’s maddening. I adore it.”",
      thought: "He asked what was for supper, and I haven’t been so wrong-footed by a man since the old dynasty.",
    },
    {
      band: "mid",
      text: "*Mei Ying is lounging in your chair when you come out, wearing your face to perfection.* “Every great crossing changes a cultivator’s face by a hair, darling liar. Foxes can see it. I wanted to be sure I had the new one right.” *The illusion drops with a sigh.* “I don’t. You’ve gone and got more honest.”",
      thought: "I can copy any face in the Nine Provinces, and his keeps refusing to be the face of a villain.",
    },
    {
      band: "mid",
      text: "*A single silver tail-hair wound round a note.* “Eight of my tails are borrowed, little villain; stolen, if we’re honest, and we aren’t. The ninth is mine. When a fox wants a man to know she watched his crossing, she sends a hair from the true one.” *Beneath:* “Don’t ask which.”",
      thought: "I plucked it myself and it stung, and he will never know which tail it came from, and I will tell him anyway one day.",
    },
    {
      band: "late",
      minTale: 4,
      text: "*Mei Ying steps out of the moonlight without a single glamour, her voice astonishingly plain.* “Nine hundred years I played games to stay warm. When you entered {realm} I forgot to put on a face, {name}. This is the only one I have. I’m not going to change it.”",
      thought: "One true tail and one true face, and I am showing both to a man who could see through the other eight anyway.",
    },
    {
      band: "late",
      flag: "ms_meiying_4",
      text: "“Nothing up my sleeves, darling.” *She proves it slowly, sleeve by sleeve, in your lamplight.* “There’s an old fox vow for a mate who climbs past the clouds: no illusions for one whole night. I’ve never kept it. I never had anyone to keep it for. Tonight I’d like to try.”",
      thought: "A whole night with nothing between us but my own face, and I am more frightened than I was of any emperor.",
    },
  ],

  shuyao: [
    {
      band: "early",
      text: "*A soul-lantern on your sill burns a shade warmer than its fellows.* “In this one’s day, a family hung a white lantern at the gate for a crossing, so the dead would know not to call that soul home yet. This one has hung one. It is only habit.”",
      thought: "Four hundred years since this one hung a lantern for a living man, and the habit came back to my hands at once.",
    },
    {
      band: "early",
      text: "*A note in archaic, careful brush.* “This one reached the second layer at nineteen and was scolded for it, since a bride ought not to outrank her groom. You outrank everyone, it seems. How restful for you.”",
      thought: "The scolding stung for four centuries, and it took one breakthrough of his to make this one laugh at it.",
    },
    {
      band: "mid",
      text: "*Shu Yao is standing in your doorway, hands folded in her wide sleeves.* “When a soul grows strong enough to linger after death, the lantern-keepers of the Abyss write its name on a fresh lantern, in case it is ever needed. This one wrote yours.” *A pause.* “Then this one put it out, very firmly. It will not be needed.”",
      thought: "Four centuries of lighting lanterns for the dead, and the first one I ever snuffed on purpose bore his name.",
    },
    {
      band: "mid",
      text: "*Grave-paper, old-fashioned brush, the ink faintly luminous.* “Every soul-lantern in the hall leaned south at once as you climbed to {realm}, and this one could not make them stand straight. They are drawn to warmth. So, it seems, is this one. If it please you, do not climb any warmer for a while. The hall is becoming unmanageable.”",
      thought: "The lanterns leaned toward him and so did this one, and only the lanterns can be blamed for it.",
    },
    {
      band: "late",
      text: "*Shu Yao sets a soul-lantern beside your supper bowl and watches you eat, as she does when she has something to say.* “Four hundred years ago a groom left this one at the altar because Heaven called him to his destiny. Tonight the sky called you to {realm}, and you came back down the stair to eat.” *Very dry:* “This one notices the difference.”",
      thought: "Heaven took my groom for a hero’s part, and it could not take this man away from a bowl of soup.",
    },
    {
      band: "late",
      flag: "ms_shuyao_4",
      text: "“If it please you, this one would borrow some warmth.” *She is beside you already, the old wedding silk folded over her arm.* “A ghost may keep it only until dawn, and a man at {realm} has more than enough to lend. This one will return every drop at first light.” *Almost a smile.* “Probably.”",
      thought: "Borrowed warmth till dawn, every time, and this one has not yet returned any of it on schedule.",
    },
  ],

  yanluo: [
    {
      band: "early",
      text: "*Yan Luo enters your study without knocking and stands like a verdict.* “{realm}. Entered in my ledger under ‘living, improving’. It is a short column. In two hundred years I have entered perhaps nine names there. Yours is in good ink.”",
      thought: "Nine names in two centuries, and the tenth is the first I have ever wanted to underline.",
    },
    {
      band: "early",
      text: "“A headsman’s lore, since you ask.” *You did not ask.* “A cultivator a day past his crossing has a thicker neck; the new qi settles there first. We were taught to wait a week. I mention it so that you know I have stopped measuring yours.”",
      thought: "He laughed at that, which no one has done at a headsman’s joke in three hundred years, myself included.",
    },
    {
      band: "mid",
      text: "*A black-bound register lands before you, open at a page headed with your name.* “The Abyss keeps a list of everyone within a thousand li strong enough that sentencing them would take an army. I have struck you from it. Not from mercy. From pragmatism. No one could carry it out.”",
      thought: "I struck the line with a single stroke, and my hand has not been so steady since my first day on the scaffold.",
    },
    {
      band: "mid",
      flag: "ms_yanluo_4",
      text: "*Yan Luo laughs once, which unsettles the guards outside.* “{realm}, Brother. Three centuries ago I took a head for the Script: a man framed so that a hero could inherit. I have looked ever since for a verdict I could be proud of. Tonight the sky handed one down in your favour. I concur.”",
      thought: "Gao Ren’s name sits at the top of my ledger, and tonight, for the first time, it did not sit there alone with me.",
    },
    {
      band: "late",
      text: "*A black-wax note on your desk, the hand so even it might be printed.* “Sentence on reaching {realm}: to be feared by those who deserve to fear you, and pestered by those who don’t. To be carried out immediately. The Executioner of the Abyss, with his compliments, for once.”",
      thought: "Two hundred years of sentences, and the first I ever wrote for the pleasure of it.",
    },
    {
      band: "late",
      flag: "ms_yanluo_4",
      text: "*He closes his ledger and lays his pen across it crosswise, a headsman’s sign that a case is finished.* “Counsel for the defence rests, Brother. There is no court in Heaven or beneath it left with the standing to try you.” *Dry:* “I shall need other work. I hear you want a chancellor.”",
      thought: "I closed the book on the only defendant I ever argued for, and I have never been so glad to lose a client to the sky.",
    },
  ],

  yemo: [
    {
      band: "early",
      text: "*An obsidian token arrives on a velvet cushion, carried by a silent Abyss courtier.* “We are informed you have reached {realm}. At Our court a courtier who climbs a realm must present the throne with a new insult, to show his wit grew with him. We expect one at your next visit. It had better be good.”",
      thought: "Twelve centuries of insults, and I already know his will be the first that makes me laugh.",
    },
    {
      band: "early",
      text: "*Her reply comes back with your own courier, who looks shaken.* “I condensed my first qi on the steps of this throne, while my father’s ministers argued over which of them would marry me. I found it very clarifying. I hope yours was too.”",
      thought: "The ministers all married other people in the end, and none of them ever clarified anything for me again.",
    },
    {
      band: "mid",
      text: "*A black lacquer box: inside, a gilded nail-guard and a card.* “The Velvet Abyss marks a great crossing with a gilded nail, so the climber may point at things with more authority. You will find you point at fewer things after {realm}. People simply go. I find that more interesting than the nail.”",
      thought: "I sent him the nail, which is a joke, and the card, which is not, and he will know which is which.",
    },
    {
      band: "mid",
      text: "“Our first chancellor told Us, seven hundred years ago, that nothing past the core stays amusing.” *The note is violet ink, the hand languid.* “I kept him alive three centuries to watch him be wrong. You would have saved Us the trouble. Do go on being amusing at {realm}.”",
      thought: "He has not bored me once, which in twelve centuries is the rarest thing I can say of anyone.",
    },
    {
      band: "late",
      text: "*The Empress’s private seal, which has not touched a personal letter in a century.* “I. Not We. I felt {realm} from the throne and stood up, which I have not done for anyone in four hundred years. My court has whispered of nothing else since. Come and give them something better to whisper about.”",
      thought: "I stood up for him without deciding to, and I sat down again very slowly so that it would look deliberate.",
    },
    {
      band: "late",
      flag: "ms_yemo_4",
      text: "*One line, no seal, in her own hand.* “I have dismissed my court for the night. All of it. Come down to the Abyss, my friend, and let me find out whether a man at {realm} still knows how to kneel, or only how to be knelt to.”",
      thought: "I called him my friend on paper, where it will outlast us both, and I did not cross it out.",
    },
  ],

  shenyi: [
    {
      band: "early",
      text: "*Shen Yi stands at your door with a formal bow and a folded paper held in both hands.* “This one reports: the Correction Ledger enters every crossing in the Nine Provinces within the hour. This one checked. Yours is not there. This one does not know what that means, and requests that you explain.”",
      thought: "The ledger has never once been wrong, and I went back three times to look, and it is wrong.",
    },
    {
      band: "early",
      text: "“By the Pavilion’s rites, a new realm is greeted with nine strokes of the sword at dawn.” *Shen Yi performs them in your courtyard, each one exact.* “This one has never done them for anyone outside the Tribunal. This one did them anyway. This one is uncertain whether that was proper.”",
      thought: "Nine strokes, and the ninth was a little wider than the rite allows, and I do not think it was a mistake.",
    },
    {
      band: "mid",
      text: "*A formal letter in a Tribunal clerk’s faultless script.* “Item one: the Tribunal records every cultivator who passes the core as either ‘in keeping’ or ‘correctable’. This one has seen your entry. It is the second. Item two: this one has decided the record is wrong.”",
      thought: "Item two is the first verdict I have ever written without a master’s seal beneath it.",
    },
    {
      band: "mid",
      text: "*Shen Yi sets down her sword and sits on your step, a breach of three separate rites.* “This one was a foundling. The Tribunal says this one’s parents were farmers, and that it was a mercy to take this one up. When you reached {realm}, this one thought: farmers would have been glad.” *Her composure cracks.* “I am glad. Forgive me.”",
      thought: "I said I, not this one, on his own step, and the rites did not strike me down for it.",
    },
    {
      band: "late",
      text: "*She salutes with the blade laid flat across both palms: the Pavilion’s highest form, owed only to a master.* “The Pavilion engraves a master’s name on his disciple’s sword when he makes a great crossing. This one wished to engrave yours. This one has decided not to. You would not want it, and that is why this one wished to.”",
      thought: "A sword with no master’s name is a sword that chose, and I have chosen to stand where he does.",
    },
    {
      band: "late",
      flag: "ms_shenyi_4",
      text: "“This one requests the evening.” *Shen Yi says it formally, at your door, and then her hands go to the ribbons in her hair and she cannot finish the sentence.* “That is… the whole request. By no rite at all.”",
      thought: "There is no rite for this, and I have looked, and I am glad there is not.",
    },
  ],

  qingmo: [
    {
      band: "early",
      text: "*Qing Mo leaves a single annotated slip on your desk.* “Strictly speaking, the Annals record a crossing only at the core and above. Below it, the record suggests, people are local weather. I have made an exception for you.” *A footnote, smaller:* “I have never made one before.”",
      thought: "I have rules about what the Annals may notice, and I broke one before breakfast for a man below the core.",
    },
    {
      band: "early",
      text: "“A citation, for your files.” *She hands over a page in her exact, aristocratic brush.* “Annals, volume eleven: ‘He reached Foundation, and the Tribunal did not notice.’ That one was a prince of the old dynasty. I have added you beneath him. It is the only line in six centuries I wrote purely for pleasure.”",
      thought: "The prince died unnoticed, and I mean to make very sure that the man beneath him does not.",
    },
    {
      band: "mid",
      text: "*One entry on Annals paper arrives, the ink still wet.* “For six hundred years the Tribunal has told me how to word a breakthrough: ‘by Heaven’s grace’. I have written yours: ‘by his own’. The record suggests I will be reprimanded. I find I do not mind.”",
      thought: "Two words changed in all my years of copying, and my brush has never felt so light.",
    },
    {
      band: "mid",
      text: "*Qing Mo is waiting in your study, and in her agitation has written on your desk: three dates and an arrow.* “The Annals have a blot on their first page. I always took it for a careless scribe. It is shaped like a name. The archivists say it darkened the hour you reached {realm}. They are terrified.” *She looks down.* “Apologies for the desk.”",
      thought: "A blot six hundred years older than my office answered a living man, and I am the only one who suspects which.",
    },
    {
      band: "late",
      minChapter: 10,
      text: "*She sets the first volume of the Annals on your table, open at the page where the blot used to be.* “The name is legible now. I wrote it in again in my own hand, the night of {realm}.” *Dry as old paper:* “Strictly speaking, I needed no one’s permission. Strictly speaking, I asked yours anyway.”",
      thought: "He lay under a blot since before the Annals had a second volume, and I am the scribe who wrote him back onto the first page.",
    },
    {
      band: "late",
      flag: "ms_qingmo_4",
      text: "*Qing Mo has written a line in fine ink along the inside of your wrist while you dozed, and reads it back to you, very composed.* “‘Unrecorded.’ The Annals will say nothing whatever about tonight, {name}. It is the first entry I have ever made by leaving it out.”",
      thought: "I have written down everything for centuries, and the best night of my life is the one I will never record.",
    },
  ],

  lingxiao: [
    {
      band: "early",
      text: "*Ling Xiao gives his report standing at attention.* “Report: {realm}, clean. Tribunal drill doctrine holds that a new realm is not to be trusted until it has marched a hundred li. I have marked the route. Report ends.”",
      thought: "A hundred li at his side, and I already know I will be the one who asks to march it twice.",
    },
    {
      band: "early",
      text: "“Second report.” *He sets a folded banner on your desk, plain grey, unembroidered.* “The Tribunal issues a congratulatory banner to every officer who crosses a realm. I received eleven. I burnt them. This one is my own, and it congratulates you. It is very plain. This is not a report.”",
      thought: "Eleven banners in the fire, and the twelfth sewn by my own hand, badly, for the first man I ever chose to salute.",
    },
    {
      band: "mid",
      text: "*Ling Xiao studies the settled sky with his hands clasped behind him.* “For a hundred and fifty years I watched men cross realms under the Tribunal’s banner and die for it within the decade. Its marshals are promoted to be spent. I see no one spending you.” *A rare pause.* “I approve.”",
      thought: "I promoted men to their deaths for a century and a half and called it order, and he makes it look like what it was.",
    },
    {
      band: "mid",
      flag: "ms_lingxiao_4",
      text: "*He sets a cup of plain soldier’s wine on the ground before he fills his own.* “Riverbend was four hundred, Brother. We pour for them at every crossing that matters. Yours matters.” *A small, understated smile.* “They would have liked the plain banner.”",
      thought: "Four hundred names at Riverbend, and tonight I poured for them beside a man who would have marched them home.",
    },
    {
      band: "late",
      flag: "ms_lingxiao_4",
      text: "*Ling Xiao presents himself in his old marshal’s armour, the Tribunal crest scraped off the breastplate.* “Report, Brother: {realm}. I have one question I never asked in a hundred and fifty years of service. Where are we marching?” *He waits, as though it were an ordinary question. For him, it is not.*",
      thought: "I asked where, aloud, to a commander, and the sky did not fall, and he answered.",
    },
    {
      band: "late",
      flag: "ms_lingxiao_4",
      text: "*Ninety-nine games are recorded in the margin of the board he sets on the camp table.* “The hundredth game, Brother. I promised it for a day worth remembering. {realm} qualifies.” *He sets the first stone.* “I intend to lose honourably. I intend to try very hard not to.”",
      thought: "Ninety-nine games, and I have saved the hundredth for a day I was sure would never come.",
    },
  ],

  moqing: [
    {
      band: "early",
      text: "*Mo Qing tilts his blindfolded face toward the sky as you step out.* “A small new light near the Pole tonight, young master. Star-readers say every crossing kindles a spark, and most go out within the year. Yours is in no almanac I ever read.” *He smiles.* “It is written that I would find that charming.”",
      thought: "The almanacs list every spark that ever lit, and his was never in them, and the stars are not embarrassed in the least.",
    },
    {
      band: "early",
      text: "“In the old observatory we had a habit, young master: when a pupil’s star brightened, we left the shutters open all night, so it could see in.” *He gestures with his cup toward your window.* “Leave yours open. It is written.” *A pause.* “Ah, no. I simply suggest it.”",
      thought: "I caught myself saying it is written out of seventy years’ habit, and corrected it, and the correction felt like spring.",
    },
    {
      band: "mid",
      text: "*He has taken the top step of your stair, a cup of plum wine in hand.* “Seventy years I read every page of the Script in the stars. Every crossing of this era was written a season ahead, except yours. I used to find that frightening, young master. Now I think it is the best joke in the sky.”",
      thought: "Fatalism was a comfortable chair, and this young master keeps pulling it out from under me.",
    },
    {
      band: "mid",
      flag: "ms_moqing_4",
      text: "*Mo Qing slips off his blindfold for a moment and looks straight up.* “Your star moved tonight, brother. Stars do not move. It shifted a hand’s breadth toward the Pole and settled, as though it had always belonged there and had only been waiting to be let back.” *He ties the cloth again.* “It was written. No. It was not.”",
      thought: "A star returning to its place is not in any text I own, which is why I trust it more than all of them.",
    },
    {
      band: "late",
      flag: "ms_moqing_4",
      minTale: 3,
      text: "*He takes off his blindfold to look at the sky, and his smile is quiet.* “There is a wide, bright space up there tonight where no scripture ever inked a line, brother. I spent seven hundred years learning to read the stars. I intend to spend the next seven hundred learning to read that.”",
      thought: "Seven hundred years of reading what was written, and the first blank page I ever saw is the one I would die for.",
    },
    {
      band: "late",
      minChapter: 10,
      text: "*A star-chart left on your desk, one star circled in red and labelled in his slanting hand.* “Named it, young master. It went ten thousand years without one.” *Beneath:* “Not ‘the Sovereign’s star’. That name was taken from it. I wrote ‘ours’.”",
      thought: "I named a star after the only man older than my grief, and I named it for all of us who followed it.",
    },
  ],

  huaqing: [
    {
      band: "early",
      text: "*A courier from the Cloud Throne arrives wearing more gold than your treasury.* “The Empress notes your {realm}. In the Upper Court a crossing below the core is announced by a junior clerk, if at all. She has had yours announced by a senior one. She would like you to appreciate how much paperwork that required.”",
      thought: "Three thousand years of court, and the first favour I did him was a clerk’s promotion, which tells you how I flirt.",
    },
    {
      band: "early",
      text: "*Folded round a crown-weight of old gold, a note in a crisp hand:* “My tutor made me take my first layer in full court dress, so I would learn early that a crown is heavier than any realm. It was good advice. I have sent you a crown-weight. Practise with it. You will need it.”",
      thought: "The weight is the one I trained with as a girl, and I have not let anyone else lift it in three thousand years.",
    },
    {
      band: "mid",
      text: "*Two cups arrive from the Cloud Throne, and a note in the Empress’s hand.* “The Upper Court does not drink to a crossing; it weighs it. Patriarch Cang’s assessors will already be arguing over which column to enter you in. I have sent them a memorandum, which is long and very dull and will occupy them for a season. You and I will use these.”",
      thought: "I have buried a dozen men’s careers in memoranda, and this is the first time I did it as a courtesy.",
    },
    {
      band: "mid",
      text: "*Her seal, and three lines.* “My first husband met a tribulation that should have been gentle, a thousand years ago, and did not walk away from it. I watched yours from my window with my hand on the sill. You walked away. I am telling you what I did, not what I felt.”",
      thought: "My hand left a mark in the frost on that sill, and I have told the maids not to clean it.",
    },
    {
      band: "late",
      minChapter: 10,
      text: "*Heavier strokes than usual, in the hand that signs the Upper Heavens’ edicts.* “I know now who taught the man who killed my husband. You did, ten thousand years ago, and he turned on you as well. Somewhere in your {realm}, I stopped hating the teacher for the pupil. What I would do about it: come to the Sky Gate, and I will pour.”",
      thought: "Wen Jue would have liked him, and I have decided that is the only verdict on the matter I need.",
    },
    {
      band: "late",
      flag: "ms_huaqing_4",
      text: "*The crown arrives first, in a plain box, without a note. The letter follows an hour later.* “I have taken it off for the evening. I was married twice, {name}, and chose twice, and I have learnt that the choosing is the only part that matters. I choose to be at your gate by moonrise. Open it.”",
      thought: "Two husbands remembered and a third choice made, written in plain words, which no throne ever got out of me.",
    },
  ],

  xinglan: [
    {
      band: "early",
      text: "“Don’t say it. I know what you’re going to say.” *The letter breaks off, then begins again lower down.* “I don’t, actually. Your page is blank where the breakthrough should be. Five hundred years I’ve read every hero’s crossing a chapter early. Yours arrived as news. I didn’t like it. I didn’t dislike it.”",
      thought: "News, an actual piece of news, the first in five centuries, and I read it four times to see if it would change.",
    },
    {
      band: "early",
      needs: ["moqing"],
      text: "*An uncatalogued meteor shard in pale silk, with a sardonic note.* “The old star-reader wrote to tell me you’d crossed. I already knew; I read the margin. Heaven wrote your {realm} in pencil, rubbed it out, then wrote it again. You are ruining my reputation for finishing everyone’s sentences.”",
      thought: "Mo Qing will be smug about this for a decade, and I do not mind giving him the satisfaction.",
    },
    {
      band: "mid",
      text: "*A torn page from a Script draft, folded once.* “This is what the Scribe drafted for the man who would reach {realm} in this era. He was to be tall, tragic and rather stupid. Note the margin. Someone crossed him out.” *Her hand beneath:* “It wasn’t me. I wish it had been.”",
      thought: "Heaven’s draft of him was dull, and the real one keeps writing over it in an ink I can’t read ahead.",
    },
    {
      band: "mid",
      text: "*A sealed note of three lines, the last in a different ink.* “The Script records a Daughter of Destiny’s every step in gold. Mine are tedious. Yours aren’t recorded at all, so I record them myself, in the margins of mine.” *The third line:* “That last part was unplanned.”",
      thought: "Five hundred years of gold-ink steps, and the only ones worth reading are scribbled beside them in my own hand.",
    },
    {
      band: "late",
      minChapter: 10,
      text: "*Starfall’s courier hands over a single page in sharp, bookish brush, and leaves at speed.* “I have read ten thousand years of the Script, including the page where they erased you. Tonight Heaven wrote ‘{realm}’ beside a name it is not allowed to spell. The ink is shaking. I am having the page framed.”",
      thought: "Heaven’s own pen trembled over his name, and I have never enjoyed reading anything so much.",
    },
    {
      band: "late",
      flag: "ms_xinglan_4",
      text: "*Short, for her, and the brush has stopped twice.* “I didn’t see this coming. I see everything coming. Tomorrow’s page is blank where you should be, so I’ve stopped reading ahead. Come to Starfall and be tomorrow for me, {name}.”",
      thought: "I wrote something unplanned and posted it before I could edit, and I have been surprised at myself all evening.",
    },
  ],

  chiyue: [
    {
      band: "early",
      text: "*A letter on bark older than most kingdoms.* “Boy. When I was your size the sky had different stars, and the custom for a crossing was to bite your thumb and write your name on a cliff, so the cliff would remember. Most of those cliffs are sea now. Write yours anyway.”",
      thought: "I wrote mine on a cliff that became an ocean floor, and I still know exactly where it lies.",
    },
    {
      band: "early",
      text: "*A packet of black seeds and a scrawl.* “Plant these on the night of a breakthrough; they flower when the next one comes. I planted mine thirty thousand years ago and they’re still waiting. Don’t take it personally. I was ambitious, and then I was stuck.”",
      thought: "Thirty thousand years of a pot of earth on my sill, and I have sent its sisters to the one man likely to make them flower.",
    },
    {
      band: "mid",
      needs: ["chilian"],
      text: "*A blood-red missive under claw-sharp wax.* “Felt {realm} hum all the way up at the rim, boy. Three Immortal Monarchs sweated for half that poise. My granddaughter will pretend she didn’t notice. She notices everything and says nothing; she gets that from me. Don’t tell her I said so.”",
      thought: "Chi Lian has my eyes and my silences, and I never told her either was a gift.",
    },
    {
      band: "mid",
      text: "*A note scrawled on the back of what appears to be a treaty between two extinct empires.* “The last man I watched reach this realm invited me to his celebration, then tried to seal me under a mountain. I ate the mountain. Do invite me to yours, boy. I promise to behave until the second course.”",
      thought: "The treaty paper was the most valuable thing within reach, and I would rather he had it than any archive.",
    },
    {
      band: "late",
      minChapter: 10,
      text: "*Her hand, unhurried and decadent, the ink faintly red.* “I remember the last time you stood this high, boy. You had a sect on a ridge and terrible taste in disciples. Everyone else forgot your name; I kept it, being the only one too stubborn to be told. {realm}. Welcome back.”",
      thought: "Ten thousand years of saying his name to an empty sky, and now the sky has to listen to it again.",
    },
    {
      band: "late",
      flag: "ms_chiyue_4",
      text: "“I tore the sky trying to reach where you’re standing, boy.” *The letter is short, for her.* “It left a scar the size of a continent. You walked up without a mark. Come to the edge of the Abyss tonight and tell me how. I want to hear it in the dark, with your hand somewhere I can find it.”",
      thought: "I have outlived three Immortal Monarchs and my own daughter, and I would like, for once, not to be the one who stays.",
    },
  ],
};
