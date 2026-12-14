import type { RouteLore } from "./types";

export const ROUTES: RouteLore[] = [
  {
    zoneId: "wyrm_trench",
    road: "The Black-Sand Forge Road",
    departure:
      "You leave Cloudpeak by the southern stair with the wind at your back, and by noon the green runs out. Past the Ashen Blade Wastes the sky takes on a red bruise that never fades, even at midnight. Carters on the road wrap their mouths in wet cloth and tell everyone the same thing: walk on the black sand, never on the grey. The grey is still warm.",
    waypoints: [
      {
        name: "The Quench-Water Well",
        text: "A stone well in the middle of nowhere, its rope black with soot, the only sweet water for forty li. Legion smiths once drew from it to quench their first blades, and a sword cooled here is said never to turn on its maker. The keeper is an old woman with burn-scarred hands who charges one copper a bucket and two to a deserter. “The trench gives you fire,” she says. “Bring your own patience.” Behind her a hundred notched blades stand in the sand like reeds.",
      },
      {
        name: "The Collar Cairn",
        text: "Where the road first looks down into the fissure stands a cairn of iron collars, thousands of them, fused by the heat into one rusted mound. They came from the slave pits the War-Queen burned; the freed miners left them here rather than carry them another step. Each winter a cask of wine is poured at its foot. Travellers add a pebble for luck. The old hands add nothing and do not linger, because the wraiths of the lower shafts are said to climb up at dusk and count.",
      },
    ],
    arrival: {
      name: "The Furnace-Door Ledges",
      text: "The road ends at a lip of black glass, and below it the earth simply opens. Ledges step down the trench walls in red terraces, hung with legion rope-ladders and the bright tents of the scale-cutters, while dragonblood trees on the rim weep resin like slow wounds. Lower down the walls turn orange, then yellow, then a white no eye can hold, and the heat rises in waves that make the far side swim. Drakes ride the updraft in long, lazy spirals. At the bottom something breathes, slow as a bellows, and every breath lifts the hair on your arms. The cutters work in the pauses between. When the breathing stops for longer than it should, everyone on the ledges stops too, and waits.",
    },
    steles: [
      {
        title: "The Smith's Last Quench",
        inscription: "“I fed the fire forty years / It gave me back one blade / The blade is lost, the fire remains / So learn which was the Dao”",
        note: "Cut with a chisel of wyrm-fang by a legion swordsmith who broke through to Golden Core at the trench lip at ninety, after a lifetime of failing to. Legend says he shattered his finest sword on this stone the same evening and never forged again, and that he died the happiest man in the Wastes.",
      },
      {
        title: "The Ledge-Cutters' Warning",
        inscription: "“Cut from the top / Climb by daylight / What breathes below / Is not asleep”",
        note: "Scratched in plain mortal characters by the scale-cutters' guild after a summer when nineteen of its members went down for a wyrm-heart and came back as ash. The guild re-cuts the words every spring, because the heat softens the stone and the warning keeps running.",
      },
    ],
    fitLine:
      "{mate} lays a palm flat on the black sand, then on a red seam in the rock, and grins. “Rubies grow in heat like this. The walls of an empty wyrm lair are studded with them. Just make sure it is empty first.”",
  },
  {
    zoneId: "abyss_underways",
    road: "The Lantern-Fall Descent",
    departure:
      "The road to the Velvet Abyss runs south through tea country and lantern towns, then drops. Within a day the sky narrows to a strip between cliffs, and the strip turns violet. Peddlers coming up carry lit lanterns at noon and will not meet your eye. “Going down to buy,” they ask, “or to settle a debt?” They laugh, and do not wait for the answer.",
    waypoints: [
      {
        name: "The Silk-Toll Gate",
        text: "Halfway down the cliff road an old toll gate spans the path, its doors long gone, its arch hung with cobweb so fine the light comes through it violet. The Velvet Court once taxed every bolt of silk bound for the provinces here. The toll-keepers were paid in silk too, and the last of them, they say, was wrapped in it when he cheated. Travellers tie a thread to the arch for a safe return. Thousands flutter there. Some are black, and no one admits to tying those.",
      },
      {
        name: "The Lightless Ferry",
        text: "Below the citadel the road becomes a black river, and a ferry waits on it with no lantern at the bow. The ferryman is blind and needs none; he poles by the sound of water on stone and charges one memory a crossing, any memory, so long as it is true. On the far bank glass shrimp drift in glowing clouds and pale crabs scuttle toward your lamp. His saying follows you ashore: “Down here the light comes from below. Never trust a light that falls.”",
      },
    ],
    arrival: {
      name: "The Hanging City",
      text: "Then the river opens, and above you hangs a second city upside down: galleries and balconies strung from the underside of the Abyss on ropes of night-black silk, lit by fox-fire burning where no fox walks. Ghost lanterns drift down from the Dark Market overhead like slow snow. Webs span whole halls, beaded with dew that trembles at every word spoken above, and somewhere a broken altar drips, patient as a water clock. Shadow panthers cross the silk bridges without a sound. Threads brush your sleeves and the back of your neck, light as a tailor's measuring cord. Somewhere in the dark, something is taking your size.",
    },
    steles: [
      {
        title: "The Lamplighter's Niche",
        inscription: "“Lit for a name / Out when it is forgotten / I keep them burning / Remember me back”",
        note: "Found beside a niche where one paper lantern has burned for centuries without oil. The lantern-makers of the Dark Market say a widow of their guild carved it, who lit a lamp for every soul lost in the Cardinal's purges and swore to keep each one burning. The ghost-lantern moths never touch this one.",
      },
      {
        title: "The Debtor's Pillar",
        inscription: "“What is owed goes down / What goes down is found / Pay in the light / Or pay in the dark”",
        note: "A black pillar at the head of the lower galleries, raised by the Abyss court's first headsman as a notice to debtors fleeing downward. The nether hounds still sniff it as they pass, and anyone who touches it with an oath unpaid hears baying in the tunnels before nightfall.",
      },
    ],
    fitLine:
      "“Lightless rivers make the strangest fish,” {mate} says, testing a line against the black water. “Lanternfish rise to meet the hook, and the pale crabs walk toward any light. Keep your lamp shuttered, or we are what comes to the light.”",
  },
  {
    zoneId: "roc_peaks",
    road: "The Ninth-Thunder Pilgrim Stair",
    departure:
      "Past the foothills the land tilts upward and keeps tilting, until the black crags of the roc country stand against the sky like a burnt crown. Thunder rolls there even on clear days. Storm-pilgrims pass you on the road with scars mapped across their arms, counting bolts the way monks count beads. “Ninety-nine,” one tells you happily. “One more and the Gate opens.”",
    waypoints: [
      {
        name: "The Split-Pine Shrine",
        text: "A roadside shrine built inside a pine that lightning split from crown to root, leaving both halves alive. Pilgrims call it the shrine of the Twice-Spared Immortal, after a hermit who sheltered in the tree as it was struck and walked out with his hair on end and forty years of rot burned from his meridians. Prayer strips hang from both halves, singed at the ends. The locals have a saying: shelter under the shrine in a storm, and you are asking.",
      },
      {
        name: "The Sentinel Milestones",
        text: "Above the treeline the road is marked by iron pillars carved like stern officials, one every li, planted by the Upper Tribunal to watch the ascent. Each bears a verdict naming the crime it punishes: forged passes, unlicensed flight, theft from the roc nests. Mule-drivers pass them with lowered eyes, murmuring “honoured magistrate”. The highest pillars name a crime older than the Tribunal itself, and as you pass they hum, like a struck bell trying not to ring.",
      },
    ],
    arrival: {
      name: "The Roc-Crown Saddle",
      text: "The stair tops out on a high saddle between two peaks, and the whole range opens before you: black summits shouldering into a sky the colour of a bruise, each crowned with a nest the size of a temple roof. Thunder rocs wheel overhead, their feathers crackling blue. Ibex stand on ledges no boot could hold, all facing the highest peak, where the Tribunal's sky-riders patrol the last climb toward the floating Citadel. Every ash tree on the saddle bears a lightning scar, like tally marks on a gaol wall. The air tastes of copper and your hair begins to lift. Somewhere below, a pilgrim laughs as the storm finds him. The weather here, the drivers say, has opinions, and it has just noticed you.",
    },
    steles: [
      {
        title: "The Hundredth-Bolt Stone",
        inscription: "“Ninety-nine times I was struck / Ninety-nine times I stood / The hundredth found me kneeling / And passed me by”",
        note: "Traced with a fingertip into the granite by a storm-pilgrim who climbed for sixty years toward the hundredth bolt. When it finally came he had knelt to tie a sandal, and the lightning split the rock beside him instead. He took it as Heaven's answer, walked down the mountain and opened a noodle shop.",
      },
      {
        title: "The Fledgling's Ledge",
        inscription: "“Cast from the nest / Climb back alone / The sky keeps / Only what returns”",
        note: "Carved by the roc-herders of the lower valleys beside the ledge where abandoned fledglings fall. Roc parents push one chick from every clutch to see whether it can climb home. The herders, who have lost sons of their own to these cliffs, cut the verse for both kinds of child.",
      },
    ],
    fitLine:
      "{mate} crouches by a tuft of grey fur snagged on the scree. “Storm weasels. They run before the rain, so the rain is close.” A glance up at the wheeling rocs. “And so is whatever eats weasels. Keep under the overhangs.”",
  },
  {
    zoneId: "cloud_sea",
    road: "The Drifting-Isle Road",
    departure:
      "Beyond the roc country the mountains give out and the road keeps going, a stair of white stone stepping off the last summit onto cloud. Far above, the floating Citadel hangs in the noon glare, its shadow swimming below you like a fish. “Don't look down,” the stair-porters say, “and don't look up. Look at your feet. Your feet are the only honest thing here.”",
    waypoints: [
      {
        name: "The Mulberry Isle Ferry",
        text: "Where the stone steps end, a raft of cloudwood waits at the shore of a drifting isle grown with old mulberry trees, their roots trailing into the cloud like fishing lines. The ferry family has worked this crossing for nine generations and still speaks the courtly dialect of the Citadel, though none of them has ever been allowed up. They cast nets into the cloud as they pole and haul up silver flying fish. The fare is a song. The whales, they say, prefer it.",
      },
      {
        name: "The Struck-Verdict Stair",
        text: "The road skirts the foot of the Verdict Stair, the long white flight the Upper Tribunal climbs to pass judgement. Its risers are carved with verdicts, ten thousand years of them, and in places one has been chiselled away, leaving a smooth scar the width of a hand. Jade sentinels stand on the islets beside it with scrolls in their fists. Seven of the scrolls are blank. The ferry folk say an Empress had those words struck out in a single night, and nobody has dared to ask her why.",
      },
    ],
    arrival: {
      name: "The Citadel's Shadow",
      text: "The cloud opens into a sea, rolling white from horizon to horizon, deep enough to drown a mountain. Isles of white jade float on it, each with a sentinel on its shore, and cranes rise from the smaller ones in drifts of shed down. Far off a cloud whale surfaces, its back a range of pearl hills, and sounds a note you feel in your teeth. Look down through a tear in the billows and the Nine Provinces lie below like a painted map. Look up and the Citadel's foundations fill the sky, and from them hang chains of white jade, vast and taut, sunk into something moving beneath the cloud. Then, from the Stair, comes the baying of hounds.",
    },
    steles: [
      {
        title: "The Petitioner's Stone",
        inscription: "“I climbed with my village's grief / Nine thousand steps / The door stayed closed / I leave the grief here”",
        note: "A plain mortal headstone on an islet near the Stair, carved by the daughter of a village elder who climbed to beg the Tribunal to lift a drought and was never answered. She carried the stone up on her back. On misty nights the drowned petitioners drift around it and seem, for once, to rest.",
      },
      {
        title: "The Whale-Singer's Reef",
        inscription: "“The sea is not cloud / The cloud is a song / Something under the city / Is singing it”",
        note: "Cut into a floating reef by a cloud-sea fisherman who swore he heard a whale singing beneath the Citadel every night of his life. The Tribunal had him flogged for slandering its foundations. He carved the verse the morning after, and his grandchildren still re-ink it every spring.",
      },
    ],
    fitLine:
      "{mate} lets a weighted line down into the cloud and frowns as it runs and runs. “No bottom. There never is.” A tug, and a jellyfish rises glowing on the hook. “Jellies drift up when a whale passes under. Hold on to something.”",
  },
  {
    zoneId: "starfall_ruins",
    road: "The Broken-Ring Causeway",
    departure:
      "The road to the Starfall Court begins where roads ought to end, on a causeway of pale crystal that climbs from the Citadel's outer terraces into the dark. Even at noon the stars are out above it. Astrologers' porters pass you coming down with empty chart-cases, their eyes red from watching nothing. “The sky stopped talking,” one says. “Now it only listens.”",
    waypoints: [
      {
        name: "The Moon-Osmanthus Terrace",
        text: "A terrace of old osmanthus trees the Court planted to scent the moon, and they still do: at dusk the moon passing overhead turns faintly gold and smells of honey. Novice astrologers once came here to memorise the charts, and their slates lie half buried in fallen blossom, still marked with constellations no one will read again. The gardeners' saying is carved on the gate: plant for the moon, and the moon will remember you. The gardeners left. The trees did not.",
      },
      {
        name: "The Stopped Astrolabes",
        text: "An open hall on a floating shard of terrace, crowded with astrolabes taller than a man, every one stopped at the same hour. They froze on the night the mandate charts went dark, and the brass has gone green with waiting. Small astrolabes still float about the place on their own, chiming like temple bells, and turn to point at whoever walks in. The few astrologers who stayed sweep the floor every morning, as though the hour might be about to start again.",
      },
    ],
    arrival: {
      name: "The Shattered Observatory",
      text: "The causeway ends among the outer rings of the Starfall Court, terraces of pale crystal drifting in a night that never lifts. Fallen stars lie in the courtyards, still faintly burning, and the craters around them are veined with cold gold. An avenue of willows glows at every catkin. The great observatory stands broken open, its floor glittering with sapphires shaken from the instruments, its charts dark on every wall. Comet hares streak across the terraces, and between the broken rings a ray as wide as a courtyard glides past with another sky on its back. Something in the ruins is still reading the stars. It has stopped, and it is reading you.",
    },
    steles: [
      {
        title: "The Last Reading",
        inscription: "“The chart went dark / I read it still / Heaven, I am listening / Say something”",
        note: "Carved on the rim of a dry fountain by an astrologer of the seventh rank on the night the charts failed. He sat beside it reading the blank chart until he died, and was found with the stylus still in his hand. Grand Astrologer Heng ordered that the stone be left where it stands.",
      },
      {
        title: "The Star-Wader's Stone",
        inscription: "“The river of stars runs shallow / Wade it barefoot / Every carp a constellation / Every cast a fate”",
        note: "Set at the Heavenly River Ford by a fisherman of the Court's southern shore, who waded out each night for forty years to catch star carp and let them go again. A fate caught and released, he said, was the only kind worth having. The carp still gather by the stone at dusk.",
      },
    ],
    fitLine:
      "{mate} kneels at the edge of a meadow where every blade of grass bears seven pale stars. “Seven-star grass. Breathe on it wrong and the stars fall.” Your companion cups one stem with great care. “So breathe gently. This is worth a pill hall.”",
  },
  {
    zoneId: "relic_ruins",
    road: "The Bell-Toll Approach",
    departure:
      "Toward the Crimson Eclipse the sky thins and reddens, and the road becomes a chain of floating rubble, each island older than the last. From far off you hear bells; they have not stopped since Heaven raised the Echo Legion. Matriarch Chi Yue's exiles, coming the other way with scavenged bronze, call the place the attic of history. “Mind the stairs,” they add. “Some of them are dragons.”",
    waypoints: [
      {
        name: "The Fallen Bell Field",
        text: "A field of great bronze bells lies half sunk in the earth where they fell from the pagoda's upper floors, each as large as a farmhouse. Their inscriptions are prayers in a script so old the characters still have pictures in them. Scavengers dig the bronze out a spadeful at a time and swear the bells hum under their hands on nights when another Echo rises. Lean against one at dusk, they say, and you will hear a monk on the other side, still counting.",
      },
      {
        name: "The Sandalwood Grove",
        text: "Behind a temple with no roof grows a grove of sandalwood so fragrant that the air feels thick. The temple's founder is said to have planted one tree for every disciple he lost, and to have stopped only when the grove grew larger than his sect. Each trunk is carved with a name, and every name has been scratched out by the same careful hand. Woodcutters take fallen branches only. The scent clings to the skin for days and makes old wounds ache.",
      },
    ],
    arrival: {
      name: "The Nine-Heavens Pagoda",
      text: "The last island bumps against a stair, and the Nine-Heavens Pagoda rises above you in pieces, each floor a ruin from a different age, drifting a little apart from the one beneath and held by chains and stubborn masonry. Dragon bones lie coiled across the steps, their ribs arched like gates. Orange trumpet vines climb beside them, every flower pointing up. Stone lions flank each doorway, and one of them was not facing you a moment ago. Bells toll from every floor, slow and unbroken, and through the open galleries figures of ink and ash walk in step, wearing faces Heaven once wrote to be heroes. The ninth floor is lost in red sky. It is watching the stair.",
    },
    steles: [
      {
        title: "The Ringer's Vow",
        inscription: "“One toll for each chosen / I rang and rang / Now let one bell / Ring for the unchosen”",
        note: "Carved into the base of a cracked bell tower by the pagoda's last living ringer, who served three hundred years and tolled for every Son of Destiny Heaven named. On the morning he laid down the rope he rang a single toll for no one in particular. The Script, it is said, did not know what to do with it.",
      },
      {
        title: "The Tomb-Guard's Lintel",
        inscription: "“I swore to wait / Until my lord came home / Something came home / It was not my lord”",
        note: "Scratched with a spear point into the lintel of a drifting tomb by one of the Immortal Monarchs' guards, after the Echo Legion rose and a figure of ink wearing his master's face demanded the door be opened. He refused, and refuses still. The scratches are fresh. The guard has been dead for tens of thousands of years.",
      },
    ],
    fitLine:
      "{mate} parts the deep pine needles under the old garden pines and whistles low. “Matsutake after rain, and nine-leaf grass gone wild.” Your companion's hand stops short. “Something here still weeds this garden. Pick politely.”",
  },
  {
    zoneId: "unwritten_edge",
    road: "The Last-Page Road",
    departure:
      "Past the Crimson Eclipse the road does not so much end as thin. Its paving stones grow faint, then sketched, then merely described. Ash of burned pages drifts down like grey snow, and the few travellers you meet walk quickly and say nothing at all, as though a word spoken here might be taken down. Ahead, the sky is the colour of unpainted paper.",
    waypoints: [
      {
        name: "The Margin Inn",
        text: "A wayhouse stands where the road runs along a half-finished cliff, built by Matriarch Chi Yue's exiles from scavenged timber and stubbornness. Its walls are papered with scraps the innkeeper peels from the shells of margin crawlers, notes in a cramped hand: more rain here; a treasure in this cave; kill the uncle. Guests read them over their wine and laugh too loudly. The house rule is painted above the door: “Sign the register in your own hand. Here, it matters.”",
      },
      {
        name: "The Spilled-Ink Lake",
        text: "The road skirts a black lake of living ink, larger than a province, lapping at a shore of stone that stops mid-pebble. Ink koi swim out of half-written pages caught in the shallows. Where a blot has crawled across the road the paving is simply gone, as if crossed out, and travellers jump the gap. The exiles say the lake gathers wherever the Script was rewritten in a hurry. Seen from the cliff above, its shoreline has a shape that is almost familiar.",
      },
    ],
    arrival: {
      name: "The Unwritten Edge",
      text: "Then the world simply stops being written. Mountains stand half finished, crisp at the summit and blurring into blank page below. A field of flowers waits with no colour yet, and beside it a bed of raw jade lies white and complete, as if someone took the trouble to finish one place. Faceless beasts wander where the Script forgot to draw them faces, and a tree climbs out of sight into sky that has not been decided. Along the margins walk tall figures in red lacquer, and at the sound of your step they turn, all together. Far ahead, past the ash and the drifting pages, ink is still wet on something. You hear the faint scratch of a brush. It pauses.",
    },
    steles: [
      {
        title: "The Unfinished Man's Stone",
        inscription: "“Here I was begun / Here I was left / If you are finished / Finish me”",
        note: "No one knows who carved it. The exiles found it at the foot of a half-written cliff beside a figure with a face and no back, which crumbled to ash the moment they read the words aloud. They left the stone where it stood, and every new moon someone sets a cup of wine beside it.",
      },
      {
        title: "The Exiles' Tally",
        inscription: "“The Script has no word for us / So we wrote our own / Stroke by stroke / At the edge of everything”",
        note: "Cut by one of Matriarch Chi Yue's first followers, who came to the edge after the sky was torn and stayed to see what lay beyond it. Every exile who has reached the edge since has added one stroke beneath the verse, a name in their own hand. The strokes now cover the stone, and not one has faded.",
      },
    ],
    fitLine:
      "{mate} sets an axe against the bark of a tree whose top vanishes into blank sky. “Jianmu, the ladder-tree.” A long pause. “I have felled ten thousand trees, and every one knew how tall it was. This one has not decided yet.”",
  },
];
