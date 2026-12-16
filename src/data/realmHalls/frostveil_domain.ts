// Queen Leng Shuang's court as a place you walk into: the Frozen Citadel of the Frostveil Shattered Star Domain.
// Written to match docs/STORY_BIBLE.md, her court (data/domains/courtsA.ts), her pack (companions/packB.ts) and her
// book design (accent #1c4c7c, #9cc8f0, frost motif, glyph 霜).

import type { RealmHallDef } from "./types";

export const REALM_HALL_FROSTVEIL_DOMAIN: RealmHallDef = {
  realmId: "frostveil_domain",
  companionId: "lengshuang",
  hallName: "The Hall of Falling Breath",
  hallDesc:
    "The doors of the Frozen Citadel open without a herald onto a hall of blue glacier ice, its pillars clouded with the dim shapes of stars that fell into them centuries ago. Your breath leaves you as a scatter of crystals and rings faintly on the floor, the only sound in the room; the Snow Guard line the aisle with starsteel at their shoulders and do not move their eyes. At the far end, on the ice throne, the Queen of Frostveil waits for you to come to her, because no one here has ever made her come to them.",
  hallArt:
    "The empty throne hall of the Frozen Citadel, 9:16: a long aisle of clear blue glacier ice between tall pillars with fallen meteorites sealed inside them like dim stars, the ice throne at the far end crested with the frost glyph 霜. Palette of deep sapphire (#1c4c7c), pale ice blue (#9cc8f0), silver and white; cold dawn light through high frosted windows, breath-crystals glittering in the still air. Silent, austere and immense.",
  throneArt:
    "Queen Leng Shuang on her ice throne in silver court robes and white gauntlets, silver crown, silver hair in a single braid, one gauntleted hand on the armrest and the frost glyph 霜 carved in the crest above her head. Deep sapphire and ice-blue palette with silver light; one pale shaft of light falls on her while the rest of the hall lies in blue shadow. Regal and glacial, with the faintest warmth in her eyes.",
  chamberArt:
    "Queen Leng Shuang alone with the Sovereign in the hidden warm room behind her throne: a roaring hearth, white furs on the floor, her crown on the mantel and both gauntlets off, silver hair loose, sitting close against him with her bare hands held out to the fire. Warm amber firelight against walls of ice blue and a frosted window running with meltwater. Intimate, quiet, at ease.",

  places: [
    {
      id: "lake",
      name: "The Lake of the Ninth Snowfall",
      glyph: "湖",
      desc: "A frozen lake below the citadel walls, its black ice so clear that drowned pines stand beneath it like a second, silent forest. Faint rings scored into the surface mark every place a vow or a sentence was spoken.",
      notes: [
        "On the ninth snowfall of every year Frostveil holds its weddings and its executions on this ice, because highland law says the lake hears every word spoken on it and keeps it until the thaw. The ice-wardens of the Lin family have measured it every dawn for two hundred years with the same bronze auger, and it has not thawed in living memory. Children skate on the oldest rings for luck; nobody skates on the new ones.",
        "The old women of the lower city say that on the night the Queen judged her uncles the lake rang like a struck bell, three times, and the ice-wardens have never cut a wedding ring within a spear’s length of those three marks since. Recruits of the Snow Guard are sent out on their first night to stand where Qin Haoran went through the ice. Most come back saying the ice there is warmer than it should be, and nobody can explain why.",
        "Three hundred years ago Queen Leng Yuhan swore the highland oath on this lake, bare-handed, to a smith of Clan Ruan, and her council made her break it within the year. The lake has kept the broken vow ever since; that, the Queen tells you, is why it never thaws, and why no monarch dared say those words again until she said them to you. “It has been waiting three hundred years for one that holds,” she says, and looks at the ice as if it owes her something.",
      ],
      art: "The frozen Lake of the Ninth Snowfall below the Frozen Citadel at blue dusk, 16:9: black ice so clear that drowned pines show beneath it, faint scored rings across the surface, the citadel’s ice towers on the far shore. Deep sapphire, pale ice blue and silver under the first stars; vast, still and listening.",
    },
    {
      id: "garden",
      name: "The Garden of Three Stones",
      glyph: "石",
      desc: "A walled garden inside the citadel where nothing has ever been planted, its snow raked each dawn into long, even lines. Three grey stones stand in it, uncut and unnamed.",
      notes: [
        "The gardeners rake the snow here in silence at first light, in patterns the old court called ‘the lines of the waiting year’, and no visitor may brush the snow from the stones. The stones bear no names, and everyone in Frostveil knows whose they are. Once a year, on the night she crowned herself, the Queen stands before them alone for an hour.",
        "Look closely and one stone is chipped at the corner, where the Queen struck it with her gauntleted fist the first year and never struck it again; it belongs to Leng Kuo, the third uncle. For ten springs someone came over the wall before dawn to clear the snow from that stone alone, and the gardeners were ordered by the Queen herself to see nothing. They say she has always known who it was.",
        "There was meant to be a fourth stone. The night she signed the three warrants she had one quarried for herself as well, because a queen with the Frost Heart does not expect to grow old, and it lay under a tarpaulin in the gardeners’ shed for ten years. The winter she first took off her gauntlet for you, she had it cut into the hearthstone of the warm room. “You have sat on Our grave,” she says, “and it is much improved.”",
      ],
      art: "A walled snow garden inside the Frozen Citadel at first light, 16:9: snow raked into long parallel lines around three uncut grey stones, one of them chipped at the corner, pale blue walls and an icicled gateway. Pale ice blue, white and grey with one shaft of cold gold dawn; austere and grieving.",
    },
    {
      id: "spires",
      name: "The Starfall Spires",
      glyph: "星",
      desc: "Spires of blue glacier ice rise from the plain like broken spears, pocked with the scorched craters of fallen stars. Rope ladders hang down their faces, and a small bronze bell hangs beside every fresh crater.",
      notes: [
        "Every winter meteorites fall from the domain’s broken sky and bury themselves in these spires, and quarry crews race the star-beasts to dig them out before the cold sets the starsteel too deep to cut. Each new crater gets a bell; a bell that stops ringing means a beast has found it first. Glacier Quartermaster Han stamps every ingot with its spire and its winter, and every Snow Guard blade in Frostveil carries his marks.",
        "Han keeps a second ledger, of the crews who did not come down, and every spring the Queen reads it from first page to last before she will sign the quarry charters. Her crown is not the old one: within a month of the three warrants she had the Frost Crown melted, because her uncles had handled it, and Han’s father reforged it from that winter’s stars. The quarrymen call it the Crown That Was Washed.",
        "For ten winters the crews were paid, in secret and from the Queen’s own purse, to dig for one star in particular: the one that fell into the Spire of the Old Ladder the night she was born, which her mother marked in the ice with her own hairpin. Han’s crew reached it last winter. The Queen had it forged into a sword, and has not told the court whose hand it is meant for.",
      ],
      art: "The Starfall Spires, 16:9: towering blades of blue glacier ice rising from a white plain under a cracked, star-streaked sky, their faces pocked with scorched craters, rope ladders and tiny bronze bells hanging beside them, a meteor falling in the distance. Deep sapphire and ice blue with ember orange glowing in the craters; one small quarryman far off on a ladder.",
    },
    {
      id: "tower",
      name: "The Star Horn Tower",
      glyph: "塔",
      desc: "The citadel’s highest tower, a needle of ice and starsteel with a great horn of white bone mounted on its roof. The stars above it look close enough to cut a hand on.",
      notes: [
        "Queen Leng Yuhan raised the tower to watch the broken barriers where the star-beasts cross, and the Star Horn on its roof is sounded whenever a star falls: two blasts for the near spires, three for the far ones, so the quarry crews know where to race. In a heavy winter it sounds all night. The lower city sleeps through it; visitors do not.",
        "Since she was a girl the Queen has climbed it alone on clear nights, and by her order the tower guard keeps the foot of the stair, never the top. They hear her talking up there and assume it is to the stars. Old Qiu sends up a basket of chestnuts on a rope at midnight, and the basket always comes down empty.",
        "The winter her mother died, the court astrologer told a twelve-year-old girl that her mother had been ‘written in the stars’. That same night she climbed this tower and began to give every star over Frostveil a new name of her own, so that no astrologer could ever read them again. She has never stopped; the names are cut, very small, into the underside of the roof beam, and the newest is the only one she will not read aloud to you.",
      ],
      art: "The Star Horn Tower at midnight, 16:9: a needle of ice and starsteel rising above the Frozen Citadel’s roofs, a great white bone horn mounted on its flat roof beside a bearskin, under a sky so clear the stars look sharp and close, a few falling in silver splinters. Deep sapphire and silver palette with glittering frost; lonely and enormous.",
    },
    {
      id: "pass",
      name: "The North Pass",
      glyph: "關",
      desc: "A white throat between two glaciers where the only winter road climbs into Frostveil, barred by a wall of blue ice studded with starsteel bells. The Snow Guard’s watch-house squats beside the gate, its chimney the only smoke for a day’s ride.",
      notes: [
        "Every traveller who crosses the north pass in winter is written into the Book of Crossings, which the Snow Guard have kept since the wall was raised: those who die on the road in red ink, those who arrive in blue. A third column, headed ‘Fools’, is for anyone who crosses alone in a snowstorm. In three hundred years it has filled four pages.",
        "Nearly half of the fourth page is the Sovereign’s name, and the Snow Guard say the Queen reads the Book every week, beginning from the back. Since his first crossing she has had a narrow window cut in the north wall of her study, from which the pass can be seen on a clear day. The guards call it the Queen’s Impatience, very quietly, and only to each other.",
        "In the highland clans, when a woman has the pass-bells rung twice for a traveller, she declares before the whole valley that he is her hearth-guest, and that whoever touches him touches her hearth. The Queen gave Captain Ruan that order the winter you first came, long before she would admit anything to you or to herself. Ruan rang them twice, said nothing, and kept his face perfectly still for a very long time.",
      ],
      art: "The North Pass in a snowstorm, 16:9: a narrow white throat between two glaciers, closed by a wall of blue ice studded with starsteel bells, a squat stone watch-house beside the gate with warm light in its window and a single thread of chimney smoke. Ice blue, grey and white with one amber window; wind-blown and watchful.",
    },
  ],

  topics: [
    {
      id: "lengshuang_t_silence",
      title: "Why the court keeps silent",
      stage: "aligned",
      text: "*She lets the question hang until the frost on the windows thickens.* “Our uncles kept a loud court. Every minister spoke at once, every one of them lied, and the noise hid which.” *She lays one gauntleted hand flat on the armrest.* “The morning We took the crown, We decreed that no one speaks in this hall until addressed. Now, when a man lies to Us, We hear his breath change before the words. In silence, Sovereign, a lie is very loud.” *A pause, measured to the heartbeat.* “Our ministers think the custom is cruelty. It is the opposite. A man who is never allowed to babble is never forced to perjure himself to keep up.” *Her eyes rest on you.* “You are the only one who speaks first. We have not yet decided what that tells Us. That is all.”",
    },
    {
      id: "lengshuang_t_starsteel",
      title: "The stars that fall here",
      stage: "aligned",
      text: "“Frostveil’s sky was broken long before Our line took the throne. No one remembers by what.” *She turns her head toward the high windows, where a pale streak is sinking toward the spires.* “Every winter the broken pieces come down. Stars, the commoners say; iron with a grudge, says Quartermaster Han. They bury themselves in the glacier, and the star-beasts come through the barrier to eat the warmth out of them before the cold seals them in.” *She flexes her gauntleted fingers.* “We race them for it. Every blade of the Snow Guard, every hinge of this citadel, Our crown. A star that falls in winter is a sword by spring.” *Coolly:* “We lose men to it every year. We know each name. You may think Frostveil cold, Sovereign. It is merely paid for.”",
    },
    {
      id: "lengshuang_t_yingxue",
      title: "Ying Xue, who teases her",
      stage: "sworn",
      text: "*Her mouth very nearly moves.* “Ying Xue.” *She says it the way other women say the name of a troublesome cat.* “Four years ago Our patrol found a girl at the mouth of a star-tomb on the eastern ice, half dead, with three years of solitude in her and a sealed door at her back. She had held it alone. She would not say against what.” *A silence.* “I carried her to the horses myself. She bit me.” *The ‘I’ goes by unremarked.* “When she could stand, she knelt and swore herself to Us, and the next morning she told Us Our crown was crooked. It was.” *She glances toward the door, where a spear-butt has just shifted very slightly.* “She is the only subject in Frostveil who is not afraid of Us. We find We cannot do without one. Do not tell her. That is all.”",
    },
    {
      id: "lengshuang_t_fengling",
      title: "Letters from the War-Queen",
      stage: "sworn",
      text: "“Eleven years.” *She does not pretend not to understand.* “The first came the month before Our crown. Twelve lines. She called Us a snow-pale girl hiding behind her uncles and asked whether We could hold a sword or only a teacup.” *A long pause.* “I was twenty-one. No one else in the Nine Provinces had noticed that I existed. She had.” *Her voice cools again at once.* “We have answered every letter. Our replies are shorter. Ying Xue claims We keep hers in a box beneath Our bed; Ying Xue has been posted to the outer passes for less.” *A silence.* “She has crossed Our border three times and found it frozen three times. If anyone else crossed it, she would come north to kill them herself, out of pique.” *Flatly:* “That is not friendship. We have no word for it. That is all.”",
    },
    {
      id: "lengshuang_t_hands",
      title: "What bare hands mean",
      stage: "pact",
      text: "*She looks down at her hands, both bare, as if they belonged to someone she is only beginning to know.* “In the highlands a hand is not a thing you show. Gauntlets at table, gauntlets at prayer, gauntlets in bed if the winter is hard. A bare hand held out means: here is the part of me the cold can take. Take it first.” *She turns her palm up between you.* “Mothers do it for children. Old soldiers do it for one another, once, before a battle they do not expect to see the end of. A woman does it for a man exactly once, and the whole valley knows what it means by supper.” *A glacial look, entirely ruined by the colour in her face.* “We did it in Our own throne room, before the court. The ministers still do not know what they saw. Captain Ruan knew at once. That is all.”",
    },
    {
      id: "lengshuang_t_crown",
      title: "The dawn she crowned herself",
      stage: "pact",
      text: "“There was no one to crown Us.” *She says it simply, the crown on the table between you.* “The priests had fled, the ministers were hiding, and the three men whose duty it was lay on the lake. So at dawn I walked into this hall alone, lifted it off its cushion and put it on.” *Her mouth tightens.* “It was too large. It had been fitted for my uncles’ heads. I packed the band with a ribbon of my mother’s, so it would not slip while I gave my first decree.” *She turns the crown over and shows you the inside of the band: a strip of faded blue silk.* “Han’s father reforged the crown that spring. I had the ribbon moved into the new one.” *Quietly:* “The first person to kneel to me was Old Qiu, with a bowl of congee. She told me to eat it before I fainted. I did. That is all.”",
    },
    {
      id: "lengshuang_t_warmroom",
      title: "Who built the warm room",
      stage: "wed",
      text: "*She is lying with her head on your chest before the hearth, and she answers without lifting it.* “Queen Leng Yuhan. Three hundred years ago.” *Her bare fingers trace slow circles over your heart.* “She built it for the smith she swore herself to on the lake, so he would have somewhere warm to wait for her. Her council broke the vow before the hearth was ever lit. She sealed the door and never came here again.” *A pause.* “I found it at twelve, hiding from my uncles. I lit the hearth myself and sat beside it every winter for twenty years, alone, keeping it for no one.” *She lifts her head at last, silver hair spilling over you both, and her eyes are warm and very unqueenly.* “It was built for a husband, husband. It has waited a long time for its purpose.” *She settles back down.* “Do not move. You are the purpose. That is all.”",
    },
    {
      id: "lengshuang_t_laughed",
      title: "What made the Queen laugh",
      stage: "wed",
      text: "“The tariff minister asked Ying Xue, who asked Qin Shuang, who asked Captain Ruan, who very sensibly asked no one.” *She is fighting her own mouth and losing.* “The whole court wishes to know what you whispered in that hearing. They have a wager on it.” *She leans close, her breath warm now where it used to fall as frost.* “They think it was a joke about the minister’s hat. It was not his hat.” *A pause long enough to be cruel.* “You told me his voice sounded exactly like a goose in a bucket. Then that I was beautiful when I was trying not to laugh. Then you described, in some detail, what you intended to do about it after the hearing.” *Colour climbs from her collar.* “I laughed at the goose. Let that be understood. The rest I did not find funny at all.” *Her bare fingers slide into yours.* “I found it binding. You will keep your word tonight. That is all.”",
    },
  ],

  strolls: [
    {
      id: "lengshuang_s_skaters",
      placeId: "lake",
      text: "*Children are skating on the oldest rings of the lake, and at the sight of the Queen every one of them stops dead, except the smallest, who cannot stop at all and slides straight into your shins.* *She sits down hard on the ice and stares up at the crown in mute horror.* *Leng Shuang regards her for a long, glacial moment.* “Your weight is on your heels,” *she says.* “Lean forward. Bend the knee. Again.” *The girl goes, wobbling, and does not fall.* *The Queen watches her all the way to the far ring.* “My mother told me the same,” *she says, not looking at you.* “On the same ring. That is all.”",
    },
    {
      id: "lengshuang_s_warden",
      placeId: "lake",
      text: "*An old ice-warden in a sealskin coat kneels at the edge of the lake with a bronze auger, as his family has every dawn for two hundred years.* *He bores, measures, and announces to the Queen, gravely,* “Three spans and a thumb, Majesty. The lake is listening.” *She inclines her head as if receiving an ambassador.* *As you walk on, he calls after you both:* “Mind what you swear on it, my lord. It keeps everything.” *Leng Shuang does not turn around.* “Old Lin says that to every man I walk with,” *she says.* *A pause.* “You are the first.”",
    },
    {
      id: "lengshuang_s_qiu",
      placeId: "garden",
      text: "*Halfway across the raked snow a short, round old woman in a cook’s apron bars the path, holding a paper cone of chestnuts too hot to hold.* “Old Qiu,” *the Queen says, very coldly, which does nothing at all.* *Old Qiu puts the chestnuts into her gauntlets, looks you up and down, and pinches your arm.* “Better,” *she tells the Queen.* “Not too thin, this one. You eat when he eats?” *Leng Shuang says nothing. Old Qiu nods as though answered and stumps back towards the kitchens.* *The Queen holds out the cone to you without a word.* “She does not kneel,” *she says.* “I hope she never learns how.”",
    },
    {
      id: "lengshuang_s_bell",
      placeId: "spires",
      text: "*On the Starfall Spires a crater bell is ringing in the wind, and then, abruptly, it is not.* *The quarry crew on the ladder freezes. Leng Shuang does not.* *She lifts one hand, a sheet of frost runs up the glacier face faster than a man can climb, and something with too many eyes slides out of the crater, encased, and drops into the snow at your feet.* *Quartermaster Han leans over the edge and calls down,* “My thanks, Majesty! That’s the third this week!” *The Queen brushes the frost from her gauntlet.* “It wanted the star,” *she says to you.* “So did We. We are better at wanting. That is all.”",
    },
    {
      id: "lengshuang_s_ying",
      placeId: "tower",
      text: "*At the top of the Star Horn Tower you find the bearskin already occupied: Ying Xue, flat on her back with a bag of Old Qiu’s chestnuts, watching the sky.* “Majesty. My lord.” *She does not get up.* “Clear night. I thought I’d keep your place warm.” *Leng Shuang looks at her the way a glacier looks at a village.* “Down.” *Ying Xue rises, unhurried, leaves the chestnuts and folds the bearskin back invitingly, then pauses at the hatch.* “The Broken Spear’s very bright tonight,” *she says innocently, and drops out of sight.* *The Queen stares at the hatch.* “She has been listening on the stair,” *she says.* “For years. I am going to have her promoted.”",
    },
    {
      id: "lengshuang_s_book",
      placeId: "pass",
      text: "*In the watch-house at the north pass Captain Ruan lays the Book of Crossings open on the table at the page headed ‘Fools’, and stands back with the face of a man who has done nothing whatsoever.* *Your name is written there eleven times in a row.* *Leng Shuang reads down the column with one gauntleted finger.* “Eleven,” *she says.* “In snowstorms. Alone.” *Ruan studies the ceiling.* *She takes the brush from the ink and, beneath your last entry, in her stiff and perfect court hand, adds a line of her own: ‘Arrived warm. Was expected.’* “That is all, Captain,” *she says, and Ruan bows very low, to hide his face.*",
    },
  ],

  regalia: {
    setName: "Regalia of the Ninth Snowfall",
    setDesc:
      "Five heirlooms of Frostveil, gathered by the Queen from her quarries, her armoury and her own shoulders for the man she chose on the ice. In Frostveil a queen does not give gifts; she gives inheritances.",
    weaponStyle: "blade",
    pieces: [
      {
        slot: "weapon",
        name: "Little Frost, the Birth-Star Sword",
        desc: "Forged last winter by Quartermaster Han from the star that fell the night the Queen was born, which her mother marked in the ice and the quarry crews dug for ten years. She named it with the name her mother called her, and has told no one else why.",
        art: "A long single-edged starsteel sword, the blade pale blue with drifting points of starlight inside the metal, a silver guard shaped like a six-pointed snowflake and a grip wrapped in faded blue silk, frost curling off the edge. Deep sapphire and ice-blue palette, cut out on a plain background.",
      },
      {
        slot: "head",
        name: "Circlet of the Winter of Teeth",
        desc: "The war circlet of the north pass wardens, worn by Captain Ruan’s grandfather through the forty days the pass held against the star-beasts in the Winter of Teeth. Ruan brought it to the throne before the Queen had finished asking for it.",
        art: "A plain, heavy circlet of dark starsteel set with a single rough blue meteorite over the brow and scored with old claw marks, a highland warrior’s crown rather than a courtier’s. Cold blue-grey and silver tones, cut out on a plain background.",
      },
      {
        slot: "armor",
        name: "The Unworn Consort’s Hauberk",
        desc: "Ruan Gao, the highland smith Queen Leng Yuhan swore herself to, forged this starsteel scale for his own wedding three hundred years ago; when her council broke the vow, it was hung in the armoury and never worn. Leng Shuang had it taken down the morning after your pact and fitted to you.",
        art: "A long hauberk of small overlapping starsteel scales in deep sapphire blue, each scale edged in silver like frost on a leaf, with a high collar and white snow-silk lining, three centuries old and unmarked. Deep sapphire and pale ice-blue palette, cut out on a plain background.",
      },
      {
        slot: "cape",
        name: "The Mantle Laid on the Lake",
        desc: "The silver mantle the Queen took off and let fall on the ice when she swore the pact, recut for your shoulders and lined with the pelts of frost wolves from the north pass. She says it has grown too heavy for her, which is not true.",
        art: "A long mantle of silver-white brocade woven with faint six-pointed frost patterns, lined and collared in thick pale frost-wolf fur, fastened with a clasp of blue starsteel in the shape of the glyph 霜. Silver, white and ice-blue palette, cut out on a plain background.",
      },
      {
        slot: "hands",
        name: "Open-Palm Gauntlets",
        desc: "White starsteel gauntlets made to match her own, except that their palms are left open in the old highland way, so that a lord may take a hand without taking anything off. “So you need never remove them to warm Us,” she says, and that is all she says.",
        art: "A pair of white-lacquered starsteel gauntlets with articulated silver fingers and frost-etched cuffs, the palms cut open in the old highland way, one shown palm up. White, silver and pale ice-blue palette, cut out on a plain background.",
      },
    ],
  },
};
