// Matriarch Chi Yue's court as a place you walk into: the Crimson Eclipse Abyss (see types.ts).
// Written to match docs/STORY_BIBLE.md, her court in data/domains/courtsB.ts and her pack in companions/packC.ts.
// Her book's colours: crimson #8a1530, rose #f08a9e, black void; motif the moon; glyph 蝕.

import type { RealmHallDef } from "./types";

export const REALM_HALL_CRIMSON_ECLIPSE_ABYSS: RealmHallDef = {
  realmId: "crimson_eclipse_abyss",
  companionId: "chiyue",
  hallName: "The Hall Above Nothing",
  hallDesc:
    "There are no walls here and no floor, only a ring of floating scarlet rubble round a throne of red stone that hangs over the wound in the sky, with the void going down beneath it for ever. Goblets drift between the islands on their own, exiles of a hundred eras dice and quarrel on the nearer rocks, and the light is always the colour of wine held up to a fire. Beside the throne stands a slate that nobody looks at.",
  hallArt:
    "The Hall Above Nothing at the Crimson Eclipse Abyss, 9:16, empty: a high-backed throne of scarlet stone hanging over a bottomless red void, ringed by floating rubble-islands with goblets drifting between them, a blood-moon eclipse burning overhead and the torn edge of the sky curling back above it; beside the throne, a small slate on a stand. Deep crimson (#8a1530), rose (#f08a9e) and black, light like wine held to a fire; decadent, ancient and vast.",
  throneArt:
    "Matriarch Chi Yue lounging on her scarlet stone throne above the void, 9:16, in crimson-gold silk with rings on every finger, her cheek resting on one hand and a goblet of eclipse-wine in the other, watching the viewer with slow, amused, crimson-eyed interest. The blood-moon eclipse stands behind her like a halo, rubble-islands drift below, and a crescent moon and the glyph 蝕 are carved into the throne’s back; crimson and rose light.",
  chamberArt:
    "Chi Yue alone with the Sovereign in her private chamber behind the Hall Above Nothing, 4:5, at ease: she reclines on crimson cushions in a loose robe, her ink-dark hair unbound, taking off her rings one by one into his open palm as he sits beside her; a goblet and a wine jar on the floor, the eclipse glowing rose through a round opening onto the void. Crimson, rose and warm candlelight, decadent and intimate.",

  places: [
    {
      id: "rim",
      name: "The Rim of the Wound",
      glyph: "痕",
      desc: "Here the sky simply ends: its skin curls back in a ragged scarlet lip over a depth of red light, and the wind of the void pulls at everything that stands on it. Marshal Tu’s wardens walk the edge in pairs, watching upward.",
      notes: [
        "Thirty thousand years ago a woman climbed toward the author of the Script until the sky split under her, and this is the edge of what she tore; the exiles say she hung from it by one hand for nine days while Heaven threw lightning at her. Blood-Banner Marshal Tu’s wardens hold the rim against the Echo Legion and sweep what is left of the pale warriors into jars as ink and ash. On clear nights, looking up through the tear, you can see a very long way.",
        "Halfway along the lip a groove is worn into the scarlet stone in the shape of four fingers, and the exiles say it is where she held on. Every duellist touches it before fighting for a seat at her table, and every warden learns on the first day that nobody stands in it. The Matriarch claims never to have noticed, and walks round it.",
        "The exiles think she laughed at Heaven. Before she climbed she wrote on her left palm, in ink, the first thing she meant to say to the Script’s author, and on the third day the lightning burned it away and left the thin white scar she still carries; she laughed because she could no longer remember a word of it. She tells her lord she has spent thirty thousand years trying to recall it, and has lately come to suspect it was only ‘Why me?’, which she would very much prefer never to say aloud.",
      ],
      art: "The Rim of the Wound at the Crimson Eclipse Abyss, 16:9: the edge of the sky curling back like torn scarlet skin over an immense depth of red light, drifting rubble-islands and a blood-moon eclipse above, a groove the shape of four fingers worn into the red stone of the lip in the foreground. Deep crimson, rose and black void, violent and awesome; two tiny wardens far off along the edge.",
    },
    {
      id: "tombs",
      name: "The Three Tombs",
      glyph: "陵",
      desc: "Three tombs of carved jade and black stone drift among the rubble-islands like moored barges, each grander than most palaces below the sky. Wine cups stand on their roofs.",
      notes: [
        "Three Immortal Monarchs swore to end the Matriarch of the Eclipse, and these are their tombs; she keeps them as ornaments, and on each death-day she climbs onto the roof with a cup of wine and tells the occupant what he has missed. The first Monarch built his own tomb before he marched, certain of a hero’s burial, and she let him have it. The third tomb is the plainest, and the only one with a door.",
        "The exiles will tell a friend that the tombs drift toward whatever has displeased the Matriarch, and that a righteous envoy once woke to find all three moored round his guest-house. The second Monarch’s tomb is missing a corner of its roof. Ask about it and the exiles mime a bite.",
        "The second tomb is empty. The Monarch who served her a banquet of nothing but pears never died in battle: he fled, and lived out four thousand years as a farmer in an orchard below the sky, and she built him a magnificent tomb so that he could never come home without admitting it. “I outlived him,” she tells her lord. “I never said I killed him. His pears were terrible to the very end; I had a basket sent up every year to make sure.”",
      ],
      art: "The Three Tombs of the Crimson Eclipse Abyss, 16:9: three colossal floating tombs of carved jade and black stone drifting among scarlet rubble-islands over the void, one grand and gilded, one missing a bitten corner of its roof, one plain with a single door, small wine cups on their roofs, a blood-red eclipse sky. Crimson, rose and deep black, solemn and wryly grand; no people.",
    },
    {
      id: "vault",
      name: "The Scarlet Vault",
      glyph: "窖",
      desc: "The largest rubble-island is hollowed into cellars whose passages smell of old wine, cold stone and something faintly poisonous. Jars sealed with scarlet wax line the walls into the dark.",
      notes: [
        "The Scarlet Vault holds the Matriarch’s treasury: void crystal, Nine-Heavens jade and eclipse-wine, some of it older than the Nine Provinces, and by her order a cask goes down through the sky to Cloudpeak’s kitchen every month. The Scarlet Vault Steward has kept the keys for nine thousand years and has never once been seen to sit down. Below the Vault lies the Eclipse Core Sanctum, where void essence gathers under the eclipse light like dew.",
        "Eclipse-wine is made by setting open jars along the rim for one ninety-nine-day eclipse, so that the red light falls into them; the exiles who carry the jars out are chosen by dice, because a jar spilled on the rim is said to give the sky a taste for more. The Steward knows every jar by the note it gives when tapped, and swears the oldest ones hum. The very oldest is labelled only ‘Do not’.",
        "At the back of the Vault, in a niche of its own, stands one small jar sealed with her own ring, laid down ten thousand years ago for the day a polite young Sovereign of Cloudpeak would accept her alliance. When he refused, she did not pour it out, and the label in her hand still reads ‘For the boy, when he says yes.’ She has not opened it, she tells her lord, because he has not yet said it properly: on the rim, where he once said no.",
      ],
      art: "The Scarlet Vault of the Crimson Eclipse Abyss, 16:9: long cellars carved into floating red stone, rows of ancient wine jars sealed with scarlet wax receding into darkness, a faint crimson glow of crystals from below, one small jar alone in a lit niche at the far end. Deep crimson, rose candlelight and black shadow, decadent and hushed; no people.",
    },
    {
      id: "cairn",
      name: "The Flame Lily Cairn",
      glyph: "花",
      desc: "At a quiet bend of the rim stands a small cairn of grey stones, the only thing in the whole domain that is not scarlet. Flame lilies grow round its foot, and the wind of the void does not touch them.",
      notes: [
        "The exiles know whose cairn it is and do not say; by the one law, nobody asks. Fresh flame lilies appear on it every ninety-nine days, and the wardens give the bend a wide berth on their rounds. Visitors who leave anything there find it returned to them, politely, by morning.",
        "The grey stones were not quarried in the Abyss. Over the ages, exiles who wanted to give the Matriarch something, and knew better than to say so, carried them up from the world below, one stone each, and laid them on without a word; she has never thanked anyone and never taken one away. The lilies are newer: she has begun to plant them herself, and the exiles pretend not to see the Matriarch of the Eclipse kneeling in the dirt.",
        "The cairn is empty. Her daughter Chi Hua died far below, walking toward the scar she had pointed at all her life, and was mourned at a funeral her mother was too proud to attend. Chi Yue built the cairn on the spot where her daughter’s road would have reached the rim, had she finished the climb, so that there would be somewhere at the top for her to arrive.",
      ],
      art: "The Flame Lily Cairn on the rim of the Crimson Eclipse Abyss, 16:9: a small cairn of plain grey stones at a quiet bend of the scarlet sky-edge, the only grey thing in a world of red, ringed with bright orange-gold flame lilies, the void falling away behind into crimson light under a dim eclipse. Hushed and tender amid crimson and rose; no people.",
    },
    {
      id: "table",
      name: "The Table of Exiles",
      glyph: "席",
      desc: "On a broad flat island a single table of scarlet stone runs a hundred paces, set for a feast that never quite ends. Its seats are carved with the names of whoever holds them this week.",
      notes: [
        "Seats at the Matriarch’s table are won by duel and lost by dullness, and the court keeps only one law at it: never pity the Matriarch. Every ninety-nine days the eclipse turns the whole Abyss red and the exiles feast until it passes. Empress Ye Mo has a chair of scarlet stone at the far end, very fine and pointedly not a throne.",
        "There are ninety-nine seats, and the most fought over is not the one beside her but the one by the soup tureen at the lower end, because that is where she sits to tell her best stories. A seat lost to dullness is lost for a hundred years; the record holder lost his by explaining a joke. Those who break the one law are not thrown out, only never spoken to again, and the oldest of them have sat in silence at the foot of the table for six thousand years, still hoping.",
        "At the head of the table, at the Matriarch’s right hand, a place has been laid for ten thousand years: a cup, a plate, a scarlet napkin changed every ninety-nine days. She set it the day a young Sovereign of Cloudpeak refused her alliance and walked away to die, and the exiles believe it was for an enemy she meant to shame. It was for him, she tells her lord, and he may sit in it now; she simply never had the heart to tell the napkin.",
      ],
      art: "The Table of Exiles in the Crimson Eclipse Abyss, 16:9: a hundred-pace banquet table of scarlet stone on a flat floating island, set with goblets, jars and scarlet napkins under a blood-red eclipse, a high-backed head seat with an untouched place laid at its right hand, a fine chair of scarlet stone at the far end. Crimson, rose and gold candlelight against the black void, decadent and expectant; no people.",
    },
  ],

  topics: [
    {
      id: "chiyue_t_tearing",
      title: "The night the sky tore",
      stage: "aligned",
      text: "“The exiles tell it wrong.” *She swirls her wine without looking at you.* “Nine days, they say. It was eleven. Laughing the whole time, they say. I laughed on the third day, and on the eighth, and the rest of the time I was shouting at Heaven in a dialect nobody speaks any more, which was rather the point.” *She sips.* “And I didn’t climb with a sword. Swords are for heroes. I climbed with my bare hands and a goatherd’s stubbornness, and when the sky wouldn’t hold me, it tore.” *She turns her left palm up, idly, then turns it down again before you can look.* “They also say I was magnificent.” *A slow, crimson smile.* “That part they have right, boy. Drink your wine.”",
    },
    {
      id: "chiyue_t_law",
      title: "Why no one may pity her",
      stage: "aligned",
      text: "*She laughs, low and genuinely amused.* “You think it’s pride. It is, a little. Mostly it’s hygiene.” *She sets her goblet on the arm of the throne.* “Pity is how Heaven gets in, boy. It writes you a sad story, and then everyone who loves you starts reading it to you, and you begin to believe it. A woman who is pitied is a woman with a part to play.” *Her eyes go briefly, dangerously still.* “I have outlived three Immortal Monarchs, a sky and most of my family. If my exiles look at me with soft eyes, I shall start to look at myself that way. So: one law.” *She picks the goblet up again.* “Anger is allowed. Gossip is encouraged. Soft eyes, never. You’ve got soft eyes now. Stop it.”",
    },
    {
      id: "chiyue_t_refusal",
      title: "The boy who refused her",
      stage: "sworn",
      text: "*Her smile goes slow and reminiscent.* “You came up the rubble in white, ten thousand years ago, with your hair tied so tight it gave me a headache to look at you. You’d come to warn me off; the Righteous Alliance was worried.” *She props her chin on her hand.* “I offered you an alliance. Heaven against the two of us. You thought it over very seriously and said, ‘With respect, Matriarch, I’ll find another way.’ Then you lectured me for an hour on the proper treatment of captured demons.” *She laughs.* “And got lost leaving. I sent a goblet after you to show you the way, and you bowed to it.” *Her voice softens, barely.* “When Heaven burned your name, boy, I was the only one who still had it. I said it into the void every ninety-nine days. Just to annoy Heaven.”",
    },
    {
      id: "chiyue_t_chairs",
      title: "Thrones are only chairs",
      stage: "sworn",
      text: "“Ye Mo told you, did she?” *She looks delighted.* “Twelve hundred years ago a sharp-toothed pup came up through the sky to tell me she meant to take the obsidian throne, and asked my blessing, which nobody had asked in an age. I told her thrones are only chairs. She took it as an insult.” *She runs a crimson nail along the arm of her own throne.* “It was advice. A chair is something you can get up from. Most rulers forget that, and die in theirs. I wanted her to remember.” *She sips her wine.* “She sent me a chair, you know, with a note: ‘Only a chair.’ I sit in it when I’m sulking.” *A sidelong, wicked look.* “She has never forgiven me, boy. It’s the best friendship I have.”",
    },
    {
      id: "chiyue_t_count",
      title: "The count of days",
      stage: "pact",
      text: "*She glances at the slate beside the throne, and for once does not pretend she hasn’t.* “Three hundred years of white marks. One for every day the little ember didn’t write.” *Her voice is perfectly calm.* “She keeps the same count in the Gorge, of every day I didn’t come. The exiles think I don’t know. I know her count is right to the day; so is mine. We are a precise family.” *She turns her cup slowly.* “It’s a contest, boy. Whoever stops counting first has lost, and for three hundred years I meant to win.” *A long silence. Then, very low:* “I’ve started hoping I lose.” *She sets the cup down and looks at you, crimson-eyed and fierce.* “That’s all. You may hold my hand. You may not mention it.”",
    },
    {
      id: "chiyue_t_desk",
      title: "The one at the desk",
      stage: "pact",
      text: "*She tilts her head back toward the tear in the sky, where the light is thinnest.* “Thirty thousand years ago I reached the top, boy. I stood at the edge of his room. And I forgot what I meant to say.” *She laughs, short and without much humour.* “The great rebel, struck dumb like a girl at her first audience. Heaven threw me back down while I was still opening my mouth.” *She takes your hand and turns it over, as if to read your palm.* “I’ve had a long time to compose something better. I’ve written it a thousand ways.” *Her thumb traces the lines of your hand.* “Here is the version I’ve settled on, my lord. I shall say nothing at all. I shall stand behind you, hold your coat, and watch his face when you speak.”",
    },
    {
      id: "chiyue_t_rings",
      title: "The rings she wears",
      stage: "wed",
      text: "*She spreads her fingers in the red light, ringed to the knuckle.* “Every one a story, husband. This jade was the first Monarch’s seal; I wear it backwards. This was a dragon’s. She was very ambitious, and very sweet.” *She slides one off, turns it over and slips it, still warm, onto your smallest finger, beside the ugly one she gave you the morning after the wedding.* “And this was nobody’s. A goatherd’s ring of twisted copper, from before I ever drew in qi. It turned my finger green for a thousand years.” *She looks at it on your hand and does not ask for it back.* “Before you, I never took these off for anyone. Not to sleep, not to bathe, not to kill.” *Her mouth curves, slow and decadent, and she begins, one by one, to take the rest off.* “Count them, husband. Count slowly.”",
    },
    {
      id: "chiyue_t_vineyard",
      title: "A vineyard on the rubble",
      stage: "wed",
      text: "*There is a clay pot on the arm of the scarlet throne, and in it a single vine cutting with three leaves, looking frightened.* “Don’t laugh.” *You don’t.* *She narrows her eyes anyway.* “My exiles have drunk my wine for thirty thousand years. Stolen wine, dynasty wine, wine I won off dead Monarchs.” *She touches a leaf with one crimson nail, very gently.* “I should like them to drink something they grew, on land of their own, here at the edge of the sky.” *She leans back against you, unhurried and warm.* “The Steward says nothing grows on void rubble. The Steward has been wrong before.” *She turns her face up to yours.* “Stay and see the first harvest with me, husband. It will take a century. I have nothing but time, and I’ve finally found someone to spend it on.”",
    },
    // Asked only when they hold (game/realmHall.ts topicShown): the pact she took from you (ch11), her couple.
    {
      id: "chiyue_t_queue",
      title: "Hers first",
      stage: "sworn",
      req: { anyFlag: ["chiyue_pact_free"] },
      text: "*She is lying along the scarlet throne with her head in your lap, looking up at the tear in the sky.* “Every fate, you said. Hers first.” *She says ‘hers’ as if it belonged to someone else, someone younger.* “I’ve been bargained with by Monarchs and saints and one very handsome liar. They all wanted something. My blood-core, my wound, my exiles for an army.” *Her crimson eyes find yours.* “You put me at the front of the queue and then asked for nothing. Do you know how suspicious that is to a woman of thirty thousand?” *She takes your hand and lays it on her own throat, lightly, where the pulse beats.* “I tore the sky to free a girl who was already dead. I thought it was the last thing I’d ever do for anyone.” *Low:* “You’ve started on mine. I don’t know how to be freed, boy. Go slowly. I’ll pretend I’m not frightened.”",
    },
    {
      id: "chiyue_t_goblet",
      title: "The second goblet",
      stage: "sworn",
      req: { anyFlag: ["chiyue_pact_feast"] },
      text: "*The second goblet stands at her right hand as it always does now, full, untouched. The wine in it never evaporates; she will not say what she did to it.* “For the hand that wrote her death,” *she says, following your eyes.* “You promised it to me.” *She runs a crimson nail round the rim.* “My exiles think I want to drink from his skull. Let them.” *A pause.* “I don’t want his skull, boy. I want him to sit across from me, at this table, and look at her face in my eyes, and say her name. Once. Correctly.” *She leaves the goblet where it is.* “Then I’ll pour him this, and watch him drink it, and he can find out whether I poisoned it.” *Her smile is slow.* “I haven’t decided. Thirty thousand years and I still haven’t decided. You’ll know when I have. You’ll be standing next to me.”",
    },
    {
      id: "chiyue_t_lie",
      title: "The finest lie",
      stage: "sworn",
      req: { anyFlag: ["chiyue_pact_pen"] },
      text: "“You promised me Heaven’s pen.” *She is laughing before she reaches the end of the sentence.* “To me. The witch who tore the sky. I’d write ‘and she won’ on every page and set fire to the rest.” *She wipes her eyes with the back of one ringed hand.* “I knew it was a lie when you said it. You knew I knew. You said it anyway, with a perfectly straight face, and bowed.” *She leans close.* “Do you know how long it’s been since anyone lied to me for my own pleasure, boy? Not to save their skin. Just because I’d enjoy it?” *Her voice drops.* “Ten thousand years. You did it then, too. You told me Heaven was scared of me. It wasn’t. I loved you a little for that.” *She sits back, wicked and pleased.* “Keep lying to me like that. When you do find the pen, I want to be told it’s a hairpin.”",
    },
    {
      id: "chiyue_t_xinglan",
      title: "Mountains as greetings",
      stage: "pact",
      req: { partner: "xinglan" },
      text: "*There are lilies growing on the rubble-island nearest the throne, in a neat row, the right way up.* “Don’t.” *You haven’t said anything.* “She corrected my planting. I let her.” *She swirls her wine, scowling at the lilies.* “Once, when she was a little thing with a chain on her wrist, I sent her a mountain as a greeting. It was not a kind mountain. Heaven’s favourite daughter. I wanted Heaven to see what I thought of its favourites.” *A long swallow.* “Now she walks up my stair with hawthorn in a jar and tells me I hold a trowel like a sword.” *She looks at you sidelong, crimson and almost shy.* “The Script wrote my death and her wedding three lines apart, boy. It never once thought to check whether two lines that close might touch.” *She sets the goblet down.* “It’s the only thing that page ever got right.”",
    },
  ],

  strolls: [
    {
      id: "chiyue_s_rim",
      placeId: "rim",
      text: "*She walks the rim as if it were a garden path, scarlet silk snapping in the void wind, and steps neatly round a groove in the stone without looking down.* “Mind the hole, boy.” *Two of Marshal Tu’s wardens salute; one has a jar of ink and ash under his arm.* “Full today, Matriarch. Three heroes before breakfast.” *She peers into the jar.* “Lin Feng, by the smell. He was always oily.” *She hands it back.* “Sell it to the talisman-makers. Charge double; he’d have wanted to be worth something.” *Then, to you, as the warden walks off:* “That groove isn’t mine, whatever they tell you. I only held on.”",
    },
    {
      id: "chiyue_s_eclipse",
      placeId: "rim",
      text: "*When the ninety-nine-day eclipse comes, the whole Abyss goes red as the inside of a cup, and she takes you to the very lip to watch.* “Look up, boy. Through the tear.” *Far above, past the scarlet edge, there is a faint light, like a lamp in a window very far away.* “Thirty thousand years and he has never once looked up.” *Her hand finds the back of your neck, light and possessive.* “I tried throwing rocks at him, once. Monarch-sized ones.” *She smiles at the memory.* “He moved his inkstone. That was all.” *She turns your face from the sky to hers.* “Don’t look at him so long. It flatters him.”",
    },
    {
      id: "chiyue_s_deathday",
      placeId: "tombs",
      text: "*It is the first Monarch’s death-day, and she takes you onto the roof of his tomb with a goblet in each hand.* *She sits with her legs over the carved eaves and raps on the jade with her heel.* “Wake up. I brought company.” *She pours a little wine down the tiles, where it runs into the mouth of a carved dragon.* “He swore he’d see me on my knees. He built this the week before he came.” *She passes you a cup.* “Tell him something he missed. He hates that.” *You tell the tomb about Cloudpeak.* *She listens with her chin on her hand, smiling.* “Good. He’s furious. Again.”",
    },
    {
      id: "chiyue_s_donot",
      placeId: "vault",
      text: "*The Scarlet Vault Steward leads you down the cellars with a lamp, tapping jars as he passes; each answers with a different low note.* *Chi Yue stops at a jar labelled, in very old characters, ‘Do not’.* “Mine,” *she says fondly.* “From before the Righteous Alliance. A demon god drank one cup of it and became a pacifist.” *She taps it. It hums.* *The Steward goes rigid.* “Matriarch, please.” *She pats the jar.* “I’m only saying hello, Steward.” *She leans close to you, wicked.* “Saved for the day you truly bore me, boy. You’ll know it’s coming when I fetch two cups.”",
    },
    {
      id: "chiyue_s_lilies",
      placeId: "cairn",
      text: "*She kneels by the grey cairn in her scarlet silks and digs at the red earth with a silver hairpin, because thirty thousand years have never taught her where a trowel is kept.* “Hold this.” *She hands you a flame lily bulb, then takes it straight back.* “No. You’re holding it upside down. Give it here.” *She plants it, scowling, and pats the soil flat as if it might argue.* *The wind of the void, which tears at everything else on the rim, lies down round the cairn like a dog.* *She stays on her knees a moment longer than she needs to.* “Don’t say anything kind, boy,” *she says, without turning.* “Say something about the weather.”",
    },
    {
      id: "chiyue_s_duel",
      placeId: "table",
      text: "*Two exiles are duelling on the table itself for the seventy-third seat, among the cups, and neither has spilled a drop.* *Chi Yue watches from her chair with a judge’s face.* “The one in green is better. The one in red is funnier.” *The one in red falls off the table.* *She sighs.* “Funnier, boy. That’s the whole trouble with this court.” *The winner bows to her, then, after a nervous glance, to you.* *She notices, and her smile turns slow and enormously pleased.* “You see? They’ve started bowing to the right people.” *She tosses the loser a cup of wine.* “Seat seventy-four is free next week. Try being both.”",
    },
  ],

  regalia: {
    setName: "Regalia of the Torn Sky",
    setDesc:
      "The heirlooms of the Crimson Eclipse: a sliver of the sky’s own edge, a crown taken from a Monarch who lost, and the gear of a goatherd who climbed out of the world. She gives them to her lord so that whatever he climbs next, he climbs dressed as she was.",
    weaponStyle: "blade",
    pieces: [
      {
        slot: "weapon",
        name: "Skyrend, the Sliver of the Wound",
        desc: "A blade broken from the curled lip of the torn sky itself, red as a fresh cut and finer at the edge than any smith could grind; it bites through anything Heaven has written, ink, Echoes and heroic luck alike. She snapped it off the rim with her bare hand the first night he sat on her throne, and has been waiting for an excuse to hand it over ever since.",
        art: "A long single-edged blade of translucent scarlet like a shard of torn sky, glowing faintly rose along its razor edge, a hilt bound in black leather with a small crescent-moon guard and the glyph 蝕, cut out on a plain background.",
      },
      {
        slot: "head",
        name: "Crown of the First Monarch",
        desc: "The war-crown of the first Immortal Monarch, who marched beyond the sky to end her with his tomb already built; she melted it down on the rim and recast it as a circlet set with a crescent of void crystal. It is the only crown she has ever kept, she says, because it came to her so very willingly.",
        art: "A dark gold circlet recast from an old war-crown, spiked and regal, set at the brow with a crescent of void crystal glowing blood-red like an eclipse, cut out on a plain background.",
      },
      {
        slot: "armor",
        name: "Scale of the Eleven Days",
        desc: "The scarlet dragon-scale armour she wore when she climbed the sky, scorched black down one side by eleven days of Heaven’s lightning and patched by her exiles in every era since with scales from whatever they had killed. It has been to the top once, and she gives it to her lord because it knows the way.",
        art: "A fitted coat of scarlet dragon-scale armour, scorched black in a branching lightning pattern down one side, patched with mismatched scales of crimson, bronze and jet, cut out on a plain background.",
      },
      {
        slot: "cape",
        name: "Cloak of a Thousand Deserted Banners",
        desc: "Stitched by the exiles from scraps of every banner they ever deserted: Righteous Alliance silk, demon standards, heroes’ pennants, a thousand flags of a hundred eras, all dyed one red. She used it as a throne cushion for an age, and gives it to him so that every outcast beyond the sky can see whose shoulders they follow now.",
        art: "A sweeping cloak patched together from many old banners of different weaves and faded emblems, all dyed shades of crimson and rose, with ragged battle-torn edges and a black lining, cut out on a plain background.",
      },
      {
        slot: "hands",
        name: "Gloves of the First Climb",
        desc: "Plain goat-hide gloves a herd-girl wore when she climbed out of the world, cut from a goat called General who died of old age and spite; thirty thousand years have reinforced them with dragon-scale and eclipse-iron, but the left palm is still burned through where the lightning took her words. She gives them last, and pretends it is a joke.",
        art: "A pair of old brown goat-hide climbing gloves, patched over the knuckles with crimson dragon-scale and riveted eclipse-iron, the left palm scorched through in a thin white streak, cut out on a plain background.",
      },
    ],
  },
};
