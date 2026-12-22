// The oath scenes of the last two realm sovereigns: Saintess Xing Lan (Starfall Celestial Court) and
// Matriarch Chi Yue (Crimson Eclipse Abyss). Each stage follows her MAIDEN_QUESTLINES step and plays over its
// painting (tale/<id>_court1..3). See ./types.ts.

import type { MaidenOathWriting } from "./types";

export const OATH_5: Record<string, MaidenOathWriting> = {
  // ===================================================================================
  // STARFALL CELESTIAL COURT · Saintess Xing Lan
  // ===================================================================================
  xinglan: {
    stages: [
      // I. The Uncatalogued Hour
      [
        {
          title: "The Catalogue",
          text:
            "*Star-Maiden Rou carries the catalogue of the Saintess’s days in both arms, a ledger as thick as a temple door. Five hundred years of hours, each one foreseen and entered before it came. Tonight’s line is written in ink gone brown with age: ‘Third hour after dusk. The Saintess reviews the southern charts.’*\n\n" +
            "Xing Lan reads it over Rou’s shoulder. “Then I review the southern charts.” *She does not move.* “You’re about to say the Script listens through the astrolabes. It does. Every pillar on this terrace is an ear.”\n\n" +
            "“Then we’ll stop its ears,” *you say, and set a Spirit Stone into the base of the nearest pillar.* *The great brass rings shiver, slow, and go deaf.*",
        },
        {
          title: "Seven Deaf Pillars",
          text:
            "*She follows you from pillar to pillar, naming each stone’s place a heartbeat before you set it. She is right six times. At the seventh you put the stone on the other side, for no reason at all, and she stops talking.*\n\n" +
            "*The last astrolabe falls silent, and the terrace is unheard: five centuries of listening, stopped up with seven stones.*\n\n" +
            "“One hour,” *you say,* “stolen out of Heaven’s ledger. What will you do with it?”\n\n" +
            "*She opens her mouth to tell you, and finds nothing there.* “I don’t know.” *It sounds like a confession.* “Rou, leave the page blank. If anyone asks, the hour was mislaid.” *Then, to you, very coolly:* “Pour the tea. I’ll think of something.”",
        },
        {
          title: "Whatever She Does",
          text:
            "*At first she does nothing. She drinks the tea too hot. She eats an osmanthus cake, then another she does not want, to see what it is like to do a thing for no reason. She watches a ribbon of mist cross the mountains as if it were the most important chart in the Court.*\n\n" +
            "*Somewhere in the middle of it she begins to hum: a village lullaby, slightly off-key. She was six when the Court took her.* “I didn’t know I remembered that,” she says, startled.\n\n" +
            "*When the pillars hum again she reaches for the teapot as you do, and her fingers rest on yours on the handle, and stay.* “Same hour tomorrow?” *She lifts a hand before you can answer.* “No. Don’t tell me.”",
        },
      ],
      // II. The Glass Room
      [
        {
          title: "Where She Slept",
          text:
            "*The glass room stands at the heart of the old observatory: six tall panes in a carved frame, a narrow bed, and a stack of books Grand Astrologer Heng brought her every week for five hundred years. Ward-lights burn in the glass, blue as cold stars. Heaven read her dreams through them before she woke.*\n\n" +
            "“It knows I dream of drowning in ink,” Xing Lan says, “and of a lamp left lit in a village I’m not allowed to name.” *A pause.* “It knows I dreamed of you once, before I’d seen your face. That one I’d like back.”\n\n" +
            "*You lay the Jade Lotuses along the foot of the glass. Their green light drinks the wards, one by one, and the panes begin to tick like thawing ice.*",
        },
        {
          title: "The Corridor",
          text:
            "*Heng’s star-guards come down the long corridor at a run, star-blazoned shields and spears levelled, the Astrologer’s standing order still burning in their eyes: the Saintess is not to be disturbed.*\n\n" +
            "*You turn your back on the glass and raise one hand. The front rank hits it like surf hitting a cliff.* “Your master told you to protect her,” *you say pleasantly.* “I am protecting her from a room. Step back, or I’ll protect her from you.”\n\n" +
            "*They do not step back. You hold them anyway. Behind you, you hear the first pane crack under her bare palm, then the second.* “Don’t help,” she calls.\n\n" +
            "“I wasn’t going to.”",
        },
        {
          title: "Unread",
          text:
            "*She breaks every pane herself, one for each century, and steps out through a rain of gold-lit shards with cuts on both hands that she refuses to have bound. The star-guards lower their spears. No order covers this.*\n\n" +
            "*She sleeps that night on cushions beneath the open dome, where nothing reads her, and you keep watch at the threshold with your back to her.* “Stay where I can hear you breathing,” she says into the dark. “That’s all. Don’t make it more.”\n\n" +
            "*Near midnight her hand finds your sleeve and holds it. She falls asleep holding it.*\n\n" +
            "*At dawn she sits up, astonished.* “I dreamed. I don’t remember what.” *Slowly, she smiles.* “Nobody does. It’s mine.”",
        },
      ],
      // III. Words She Didn't Foresee
      [
        {
          title: "Tonight’s Entry",
          text:
            "*The night of the great meteors. Rou brings the catalogue to the Meteor Terrace and opens it without being asked. The entry was written five centuries ago: ‘The Saintess watches the meteors alone, as every year.’*\n\n" +
            "“Five hundred times,” Xing Lan says. “I could tell you the order they fall in.” *She watches you light the Velvet Lotus Incense in the bronze dish by the rail.* “I tried to draft the oath. Eleven drafts. Every one came out in Heaven’s hand.” *She shows you her fingers, stained.* “So I’ve brought nothing. I’ve never once spoken without a page.”\n\n" +
            "“Good,” *you say.* “I’d hate to hear something you’ve already read.”",
        },
        {
          title: "The Starfall Rite",
          text:
            "*A Starfall oath is sworn at the rail of the Meteor Terrace with both hands in the hands of the one you swear to, and it is sealed by whatever star falls as the last word is spoken. The star-maidens line the terraces below with lamps. Astral Archivist Lian waits with a brush to enter it.*\n\n" +
            "“The trouble,” Xing Lan says, “is that I always know when the next star falls. I’ve timed every word of my life to the sky.” *She holds out her hands, palms up, still nicked from the glass.* “Don’t let me look up.”\n\n" +
            "*You take both her hands. She looks at you instead of the sky, cannot tell what is coming, and lets herself not know.*",
        },
        {
          title: "She Loses Her Place",
          text:
            "“I am Xing Lan,” she begins, “found in a crater, kept in a glass room…” *and stops.*\n\n" +
            "*The silence goes on. The lamps below waver. Somewhere at the back of her eyes the old draft offers her the next line, neat and gold, in a hand she knows too well: ‘and the Daughter returned to the path written for her.’*\n\n" +
            "*Her grip tightens until it hurts.* “I’ve lost my place,” she whispers. “I’ve never lost my place.”\n\n" +
            "“Take your time,” *you say.* “I have nowhere to be that Heaven knows of.” *She laughs, a short, shocked sound, and rests her brow on your shoulder for as long as one star takes to fall. Then she straightens, finds the thread of it, and goes on.*",
        },
        {
          title: "The Vow",
          text:
            "“I have read every word I ever said before I said it,” Xing Lan says, clear enough to carry to the lowest terrace. “Not these. I swear myself to {fullName}: my Court, my charts, my sight, every hour I steal from now on. I will rule Starfall in his name and read Heaven’s drafts for him until there are none left to read. I don’t know what comes after this sentence.”\n\n" +
            "*A meteor falls, late, from a quarter of the sky she would never have chosen. The lamps rise on every terrace.*\n\n" +
            "*Lian dips the brush. Rou holds out the catalogue. Xing Lan takes the brush from Lian, strikes out ‘alone’, and writes in the margin beside it, in a hand that is not Heaven’s: ‘and the Saintess refused.’*",
        },
      ],
    ],
    verdict: {
      help: "*Xing Lan steps over the threshold of her observatory and stops with one foot on the open terrace, as if the stone might not hold.* “I read four hundred endings for today. In none of them did you hand my Court back to me.”",
      takeover:
        "*She reads your terms twice: tribute to Cloudpeak, your seal above hers, her throne left where it stands.* “It’s very well drafted. I resent that.” *She signs, then asks, quite politely, whether you would draft the next one too.*",
      destroy:
        "*She watches the last of Heng’s astrolabe pillars go dark, and every chart Heaven bound to them with it, and her face does not move at all.* *Behind her the star-maidens stand unhurt, clutching their catalogues.* “Five hundred years I begged that sky to go quiet. It’s quiet. Nobody died for it.” *She shuts the catalogue in Rou’s arms and holds it closed.* “I foresaw a villain who would free me. I didn’t foresee one who would never ask me what I wanted freed.”",
    },
    swornTitle: "Saintess of Starfall, unforeseen",
    swornLine: "“I had read every word I ever spoke, until these: I am yours, Starfall keeps your name, and nobody wrote it.”",
  },

  // ===================================================================================
  // CRIMSON ECLIPSE ABYSS · Matriarch Chi Yue
  // ===================================================================================
  chiyue: {
    stages: [
      // I. Wine on a Monarch's Tomb
      [
        {
          title: "The Rim-Wardens",
          text:
            "*The tomb of the first Immortal Monarch drifts at the edge of the Abyss, black-tiled and moon-washed, with clouds piled beneath it like snow. The rim-wardens who keep the ladder to its roof are exiles, and exiles are paid. You hand Blood-Banner Marshal Tu a bowl of Spirit Stones for them, heaped and glowing green.*\n\n" +
            "*Tu weighs it and does not count it.* “She goes up alone, every year, on his death-day,” he says. “Nobody follows. Last man who tried is still falling.” *He looks up at the roof.* “She poured two cups this year, Sovereign. Before you arrived.”\n\n" +
            "*Above them, a fan of red silk snaps open and shut, once, like an impatient finger.*",
        },
        {
          title: "The Second Cup",
          text:
            "*Matriarch Chi Yue sits on the tiles in scarlet and gold, the crown of the Eclipse in her grey hair, pouring wine from a jug older than most dynasties. The second cup stands beside her, full.*\n\n" +
            "“You took your time, boy.” *She does not look round.* “He’s been dead long enough to be patient. I haven’t.”\n\n" +
            "*She raises her cup to the tiles.* “Your Majesty. You swore on your own throne to end me. Look who came up the ladder instead.” *She drinks.* “Heaven’s sending dead heroes at my walls now, old man, wearing borrowed faces. It’s run out of new ideas. You’d have laughed.” *A pause.* “No, you wouldn’t. You never did. That was always your trouble.”",
        },
        {
          title: "What He Missed",
          text:
            "*She hands you the second cup.* “Your turn. He swore to end me to save the world below. It’s only fair he hears how it turned out.”\n\n" +
            "*You kneel on the tiles and tell the dead man of the Nine Provinces, of the Sons of Destiny Heaven wrote and how each came undone, of Cloudpeak rising from its ashes.* “Your heroes are in the dust, Majesty, and a villain is drinking on your roof.” *You pour the first mouthful over the tiles for the dead.*\n\n" +
            "“Ten thousand years ago you’d have lectured me for drinking on a grave.”\n\n“Ten thousand years ago,” *you say,* “I hadn’t died yet. It improves one’s manners.”\n\n" +
            "*She touches her cup to his.* “Same night next year, boy. Bring better news.”",
        },
      ],
      // II. A Seat at Her Table
      [
        {
          title: "The Law of Seats",
          text:
            "*The Matriarch’s table runs the length of the largest rubble-island, scarlet stone scored with the names of everyone who ever won a seat at it, and the scratches of everyone who lost one. One chair at the far end, facing hers, is grey with thirty thousand years of dust.*\n\n" +
            "“Every seat here is won by duel,” Chi Yue says from her throne, chin on her hand. “The last outsider who asked was an Immortal Monarch. He lost to my cook.” *She waves at the duelling floor.* “Marshal, read him his opponents. Slowly. I want to watch his face.”\n\n" +
            "*Across the floating islands the exiles crowd the ledges to see, goblets in hand.*",
        },
        {
          title: "Heaven’s Spare Parts",
          text:
            "*Her champions are the Script’s cast-off rivals of three eras: a young master whose betrothal was broken before a hero’s whole sect eight thousand years ago; a senior brother written to steal a hero’s manual and die for it, who declined to die; a sword-maiden cast as the jealous rival who was meant to lose her man and her sword arm, and kept both.*\n\n" +
            "*You bow to each of them.* “I know your parts. I was cast in them too.”\n\n" +
            "*You tell each one the line the Script wrote for their defeat, and then do something else entirely. Golden qi coils off your sleeves like smoke off a forge. One by one they go down on the cracked stone, breathing, beaten, and more surprised than hurt.*",
        },
        {
          title: "Pretending Not to Care",
          text:
            "*Through all of it Chi Yue yawns, twice, elaborately. Her exiles notice that her wine has not been touched, and that her nails have scored four lines in the arm of the throne. None of them says so. The one law holds.*\n\n" +
            "*When the last champion yields, you climb the steps to the table with blood at the corner of your mouth. She rises, which she did not do for the Monarch, wipes it away with her thumb, and keeps your chin in her hand longer than the wiping needs.*\n\n" +
            "“That chair faces mine,” she says softly. “It belongs to the one person at this table allowed to argue with me.” *She lets go.* “Sit, boy. Before I forget that I’m pretending.”",
        },
      ],
      // III. At the Edge of the Scar
      [
        {
          title: "Lotus Smoke",
          text:
            "*At the very edge of the scar the stone runs out and the sky begins: torn, scarlet, still bleeding light after thirty thousand years. You set the Velvet Lotus Incense burning in a tripod brazier on the lip of the rock.*\n\n" +
            "“Lotus.” *Chi Yue’s mouth curls.* “Ten thousand years, and you still bring flowers to a war.”\n\n" +
            "“To an oath.”\n\n" +
            "*She is quiet a moment, watching the smoke climb toward the wound.* “My exiles say I hung from that edge by one hand for nine days and laughed. It was two hands, and I wasn’t laughing. I was swearing at Heaven.” *A thin, dry smile.* “It amounts to the same thing, from a distance.”",
        },
        {
          title: "The Last Refusal",
          text:
            "“You stood right there,” she says, pointing at a bare patch of rock. “Very stiff. Very righteous. ‘With respect, Matriarch, I’ll find another way.’ And then you went and found it, and died of it.”\n\n" +
            "*The wind lifts her red sash out over the void.* “After my daughter burned in my war, I swore I would never stand beside anyone again. Whoever stands beside me, Heaven burns. And Heaven has already written my last scene, you know: the old witch at the top of the stair, killed by the final hero.” *She looks at you sidelong.* “I’m breaking one of those tonight, boy. Possibly both.”\n\n" +
            "“Then let’s disappoint it together,” *you say.*",
        },
        {
          title: "Witnesses",
          text:
            "*They come without being called: every exile on every island, ledge by ledge, until the rubble of the broken sky is crowded with goblets raised in silence. Marshal Tu stands at the foot of the rock. Behind you, unasked, stand the three champions you beat at her table, as your witnesses.*\n\n" +
            "*An oath sworn at the scar has its own rite, which Chi Yue wrote herself thirty thousand years ago and has never used: the one who swears pours her wine into the wound, so that Heaven is made to swallow it.*\n\n" +
            "*She fills two black goblets and hands you one.* “Hold that. You pour after me.” *Her voice, for once, is not entirely steady.* “Don’t you dare say anything kind.”",
        },
        {
          title: "Wine for the Wound",
          text:
            "*She does not kneel. She stands at the edge with her goblet raised to the torn sky, crown burning in the red light.*\n\n" +
            "“Hear me, Heaven, since you’re listening. I am Chi Yue, who tore you. I kneel to nothing you wrote. This one you did not write. So I swear myself to {fullName}: my throne, my exiles, my vault, and thirty thousand years of spite. I keep the Eclipse in his name until the day we climb. And on that day, I climb beside him.”\n\n" +
            "*She pours, and the wine hisses into the scar like water on a forge. You pour yours after it, and every exile drinks.*\n\n" +
            "“Drink up,” she tells the sky. “It’s the last thing of mine you’ll ever get.”",
        },
      ],
    ],
    verdict: {
      help: "*Chi Yue watches the Echoes fall back up the wound and does not trouble to rise.* “You could have eaten all of it, and you handed it back.” *She drinks to you, slowly, as if tasting the decision.* “Thirty thousand years I’ve watched men climb past my door for power. Go on handing things back, boy. It confuses Heaven terribly.”",
      takeover:
        "*She hears your terms out, then claps once, slowly, a sound like a door closing in the next world.* “Tribute. From me. Three Immortal Monarchs never dared ask.” *She tosses you the key to her scarlet vault.* “Spend it well, boy. I’ll be watching what you buy.”",
      destroy:
        "*She watches the blood-core the Echo Legion fed on pour into you, and Heaven’s pale army starve in its ranks along the rim.* *Her exiles stand behind her, every one alive, under a red sky gone grey.* “Thirty thousand years I fought those faces, boy. You ended them in an afternoon, and took my sky’s colour with them. That red was the one thing up here I chose.” *She does not offer you wine.* “Go. Before I remember what I did to the Monarchs who decided things for me.”",
    },
    swornTitle: "Eclipse Matriarch, who climbs beside you",
    swornLine: "“I kneel to nothing Heaven wrote. Heaven never finished you, boy, so I am yours, and the Eclipse with me.”",
  },
};
