// Matron Xuan Ji's court as a place you walk into: the Emerald Bamboo Sanctuary (see types.ts).
// Matches her court in data/domains/courtsA.ts, her book (bamboo, 泉, deep bamboo green and jade mint) and STORY_BIBLE.md.

import type { RealmHallDef } from "./types";

export const REALM_HALL_EMERALD_BAMBOO_SANCTUARY: RealmHallDef = {
  realmId: "emerald_bamboo_sanctuary",
  companionId: "xuanji",
  hallName: "The Pavilion of the First Cup",
  hallDesc:
    "The Sunken Spring Pavilion sits half in the oldest spring of the Sanctuary, its floorboards laid with narrow gaps so the warm water breathes up through them and keeps the whole hall faintly misted. There is no throne: only a low dais, a cushion worn to one woman’s shape, a kettle that is never allowed to go cold, and a wall of cups on bamboo pegs, hundreds of them, each painted with the name of a household that has been heard here. Petitioners sit on the floor, drink first and speak second, and the bamboo outside whispers while they do.",
  hallArt:
    "The empty Sunken Spring Pavilion built half over a steaming jade-green spring: dark bamboo pillars, floorboards with narrow gaps breathing mist, a low dais with one worn cushion and a small iron kettle on a brazier, a wall of hundreds of tea cups hung on bamboo pegs, and rolled bamboo screens opening on a grove. Deep bamboo green and pale jade mint, warm lamplight in soft steam; calm, homely and very old.",
  throneArt:
    "Matron Xuan Ji seated on the cushion of her low dais in the Sunken Spring Pavilion, in court robes of deep emerald silk, pouring tea from a small iron kettle into two cups with unhurried grace, her eyes lifted to the viewer with dry amusement. Steam from the spring curls around her, bamboo screens and lanterns behind; deep green, jade mint and lamp gold.",
  chamberArt:
    "Matron Xuan Ji alone with the Sovereign at night in her private room behind the pavilion, her hair loosely pinned and her emerald robe loose at the collar, sitting on the edge of a small private spring with her bare feet in the steaming water and feeding him a slice of spirit peach while his tea cools beside him. One lantern, lowered bamboo screens, soft green steam; warm, teasing and tender.",

  places: [
    {
      id: "spring_heart",
      name: "The Spring Heart",
      glyph: "心",
      desc: "Beneath the pavilion a stair of wet stone winds down to a cradle of living rock where a pulse of green light beats, slow as a sleeping giant, and every spring in the Sanctuary beats with it.",
      notes: [
        "The Spring Heart is the living vein that feeds all sixty springs of the Sanctuary, a thousand households and the pill gardens that once supplied half the Righteous Alliance. Visitors may stand on the top step and no lower, and most are glad of the rule: the air below is warm as breath and the light makes the hair on the arms rise. Elder Herbalist Lu goes down each dawn with a sand-glass to count its beats and posts the number on the pavilion door like a weather report.",
        "In a good year the Heart beats twelve times to Elder Lu’s glass; in the year the cauldron drank from the oldest spring it fell to seven, and the old men of the villages still call any bad harvest ‘a seven-beat year’. It beats faster when Xiu Yin plays her flute on the stair, which she pretends not to know. On the first morning the Sovereign drank tea in the pavilion, Lu counted thirteen, and he has been insufferable about it ever since.",
        "Song Heng’s clan never approved of a spring-keeper, so the two of them were married down here by the Heart’s light, with no witness but the water. He carved both their names on the underside of the lowest step with a formation chisel, inside a tiny array meant to lead him home however lost he was in his own groves, and it still glows faintly when she sits there. In a hundred and forty years she showed it to no one, and she shows it to you without a word.",
      ],
      art: "A cavern beneath a pavilion: a winding stair of wet stone leading down to a cradle of living rock where a pool glows with a slow pulse of green light, roots and bamboo runners threading the ceiling, warm mist hanging in the air. Deep green and jade mint with soft gold lantern light from the stair; sacred, hushed and alive.",
    },
    {
      id: "groves",
      name: "Song Heng’s Groves",
      glyph: "竹",
      desc: "Bamboo taller than temple roofs, planted in patterns no one walking among it can see, where the paths fork politely and lead you exactly where the grove has decided you should go.",
      notes: [
        "The late Bamboo Formation Patriarch Song Heng planted the groves as living arrays: walk the right path and the bamboo hides you; walk the wrong one and you go in circles until supper. Guests have a strip of green ribbon tied at the wrist, which the bamboo knows and lets pass. The Righteous Alliance called the arrays demonic and executed the man who planted them; the groves did not notice, and went on growing.",
        "The villages use the groves as the safest nursery in the Nine Provinces: a lost child always comes out at the pavilion steps at suppertime, hungry and quite certain it was never lost. Xiu Yin plays among the stalks every evening to keep the arrays in tune, and on nights when a second, off-key whistle joins her flute the bamboo blooms out of season, and the aunties smile and send two bowls of soup. Nobody has ever found the far edge of the eastern grove, and nobody tries any more.",
        "One path in the groves opens for a single person’s step. Song Heng spent the whole summer of their marriage planting it, and at its end is a ring of bamboo around a flat stone just wide enough for two to sit and pour; when the north wind blows, the stalks knock together in the rhythm of his laugh. She had not walked it since the Alliance took him, until the evening she took your hand and walked you into it, and poured two cups, and said nothing at all.",
      ],
      art: "A vast grove of towering emerald bamboo with paths forking between the stalks in faint geometric patterns, shafts of light falling through mist, a strip of green ribbon tied around one stalk and one tiny robed figure far off among the trunks. Deep bamboo green and pale jade, dappled gold light; mysterious and gentle.",
    },
    {
      id: "terraces",
      name: "The Orchid Terraces",
      glyph: "藥",
      desc: "Pill gardens stepping down the valley beside the springs, rows of orchids and jade lotus in warm channels, every terrace edged with bamboo and threaded with little runnels of steaming water.",
      notes: [
        "The Orchid Terraces grow orchids and lotuses found nowhere else in the Nine Provinces, and their harvest once filled half the medicine chests of the Righteous Alliance. Widow Fu’s rows on the third terrace are the finest, and she will tell anyone who stands still long enough the name of every plant in them. The Alliance’s orders have halved since its cauldron-hero fell, so the Sanctuary sells the other half to the Jade Metropolis at twice the price and hums about it.",
        "Every terrace is named for a gardener who died tending it, and the gardeners greet the old names aloud when they start work, so the whole valley murmurs at dawn like a roll call. Blight is the one crime the terraces never forgive: a salter’s name is never spoken among the rows again. And at the very top, beside the pavilion kitchens, is a short row of plain mint that the Matron weeds herself, on her knees, and that no gardener may touch.",
        "The Matron of the Sanctuary did not arrive as anyone’s matron. She came over the southern hills at thirty, a herb-seller’s daughter with a tin of mint seed in her sleeve, and the old spring-keeper of the day took her on to scrub kettles, and ten years later named her daughter before the whole valley, which is how spring-keepers have always had mothers. The mint row has grown from that tin, re-sown from its own seed every spring for two hundred years. She tells you this while weeding it, quite matter-of-fact, and admits she has never told Xiu Yin, because the girl would cry.",
      ],
      art: "Terraced pill gardens stepping down a misty valley, rows of orchids and jade lotus in warm channels of steaming spring water, bamboo-edged terraces, and at the top a short row of plain green mint beside a kitchen roof. Clear morning light, deep greens, pale pink orchids and jade mint; abundant and lovingly tended.",
    },
    {
      id: "conference_hall",
      name: "The Pill Conference Hall",
      glyph: "鼎",
      desc: "The Sanctuary’s great hall of dark cedar and green tile, its floor ringed with alchemists’ furnace pits and, near the centre, a circle of scorched flagstones roped off with plain hemp.",
      notes: [
        "Alchemists from every sect of the Righteous Alliance come here for the Pill Conference, where the finest pill of the gathering is chosen and its maker’s name is cut on a tablet in the rafters. The ring of scorched stones marks where Mu Qingyang’s heaven-sent cauldron stood on the day it turned its hunger on the room. The Matron had it roped off rather than scrubbed, so that nobody would forget what a gift can cost.",
        "On festival nights the apprentices dare one another to step inside the ring, and the bravest swear the stones still feel hungry; Apothecary Pupil Tang charges a copper a dare and gives the coins to the spring orphans. Up in the rafters one tablet hangs blank, for the year of the cauldron. Every spring the alchemists vote on whether to carve a name on it, and every spring the vote is the same: leave it blank.",
        "One of the oldest tablets in the rafters bears Song Heng’s name, for a nine-leaf clarity pill, in the year he was a young formation master who could not brew soup. The pill was hers: the Conference admitted only sect disciples then, not kettle girls, so he entered it under his own name and spent the rest of his life telling anyone who asked that he could not brew a pill to save his life. She has never had the tablet corrected: “Let him keep one prize he didn’t earn,” she says; “he earned the rest.”",
      ],
      art: "A great hall of dark cedar beneath green-tiled roof beams, furnace pits ringing the floor and near the centre a circle of scorched black flagstones roped off with plain hemp; carved name tablets hang in the rafters, one of them blank. Shafts of afternoon light through drifting dust, deep green and charcoal with warm wood; solemn and quietly ominous.",
    },
    {
      id: "spring_gate",
      name: "The Spring Gate",
      glyph: "門",
      desc: "An arch of black bamboo bound with green copper at the foot of the pavilion path, with a stone bench beside it, a bell on a frayed rope, and a pair of straw sandals always waiting on the step for whoever arrives barefoot.",
      notes: [
        "Every petitioner to the Matron’s court waits at the Spring Gate and is given tea there before climbing to the pavilion, by a custom older than anyone living. The sandals on the step are left by the villages for travellers, and whoever takes them leaves their old pair, so the gate’s sandals have walked to every province in the south. No one, the Sanctuary says, has ever been turned away from this gate hungry.",
        "The bell was cast forty years ago from a century of bronze thank-you plaques the Righteous Alliance’s sects had sent the Matron in place of payment, every one engraved ‘With Deepest Gratitude’. She melted them down one winter because she was tired of dusting them. The villages call it the Gratitude Bell, and ring it twice as hard whenever an Alliance envoy is waiting at the gate.",
        "On the day the Alliance came for Song Heng, he asked her to stay at the gate and not follow, so that the last thing he saw of the Sanctuary would be her standing in it. She stood on the third flagstone from the arch until dawn; Xiu Yin brought her tea and she let it go cold, the only cup she has ever wasted. She has not stepped on that flagstone since, and the villages, who know, walk round it without being told.",
      ],
      art: "An arch of black bamboo bound with green copper at the foot of a path climbing through bamboo to a pavilion half over a steaming spring; a stone bench, a bronze bell on a frayed rope and a pair of straw sandals on the step. Late golden afternoon, deep green and jade mint; welcoming and a little wistful.",
    },
  ],

  topics: [
    {
      id: "xuanji_t_tea",
      title: "Tea before judgement",
      stage: "aligned",
      text: "*She pours before she answers, of course.* “It isn’t my custom, young man. It’s older than me, and I’m very old.” *She slides your cup across.* “The first Matron of the springs made it law after two brothers came to her over a water channel, and one of them killed the other on the pavilion steps before she’d heard a word. So: nobody speaks until they’ve drunk. You can’t hold a knife and a teacup at the same time, not properly.” *A slow sip.* “Half the quarrels end at the second cup, when both sides remember they’re neighbours. The other half end with me saying ‘Mm. We’ll see.’” *She smiles over the rim.* “They find that worse than any sentence. I can’t think why.”",
    },
    {
      id: "xuanji_t_springs",
      title: "Sixty springs by name",
      stage: "aligned",
      text: "“Mm.” *She pours, then counts on her fingers, unhurried.* “Sixty springs. Every one has a name, and none of them is dignified.” *She tips her cup towards the north window.* “Old Grumble, which gurgles at night. The Widow’s Kettle, hot enough to boil an egg, and I’ve no idea which widow; it was named before me. Little Liar, which looks deep and isn’t; three Alliance disciples have dived into it.” *A pleased hum.* “Song Heng named the shy one by the east grove Xuan’s Temper, because it only bubbles when nobody is looking.” *She sips.* “The bitter ones I don’t name aloud until they run sweet again. You don’t call a sick friend’s name across the room, young man. You sit by them until they’re well.”",
    },
    {
      id: "xuanji_t_xiuyin",
      title: "The girl in the Mist Pavilion",
      stage: "sworn",
      text: "*She pours, and her face goes soft before she has said a word.* “She came to us in the flood year, two months old and furious about it. Song Heng held her for an hour while she screamed, and then he hummed one of his array tunings and she stopped mid-breath, as if she’d been waiting for someone to make sense.” *A slow sip.* “She learned arrays before she learned her characters. I taught her soup, and hair-brushing, and how to say no to Yao Ling, which didn’t take.” *Her cup pauses.* “Three years she sat in the Mist Pavilion after they took him, and spoke perhaps a hundred words. I sent soup every evening and counted the bowls that came back empty.” *She looks at you.* “Then you came, and one evening the bowl came back with a note in it. Mm. I keep that note in my sleeve. Don’t tell her.”",
    },
    {
      id: "xuanji_t_songheng",
      title: "The man who walked in circles",
      stage: "sworn",
      text: "*She doesn’t pour at once, which is how you know.* “People think a formation patriarch must be a grave man. Song Heng fell into a spring drunk in his formal robes, and got lost in his own groves so often that the villages kept a lantern lit for him.” *Now she pours.* “He courted me for eleven years. Every spring he planted me a new path, and every spring I walked it and told him it went in circles. It did. He was keeping me walking beside him a little longer.” *She sips.* “His clan thought a spring-keeper beneath him. He told them the Sanctuary’s water was of more use than their bloodline, and they didn’t speak to him for forty years. Mm.” *A dry look.* “Song Ji still hasn’t forgiven me. I suspect he’s never forgiven his brother for being happy.”",
    },
    {
      id: "xuanji_t_kept",
      title: "The first thing she kept",
      stage: "pact",
      text: "*She pours two cups, then, after a moment, draws yours back across the table and drinks from it first.* “There. That’s practice.” *A dry hum.* “Two hundred years I gave everything away. My water to the Alliance for a thank-you plaque. My years to whoever knocked. My husband to their judges, because I believed a good woman stands quietly at the gate.” *She turns the cup in her fingers.* “The night we bound the Spring Heart to your mountain, I went back to my room and was sick in a basin. All those years of giving everything and the Heart to no one, and then I shared it, and my hands shook till midnight.” *She refills your cup and sets it before you.* “Keeping things turns out to be like any other muscle, young man. Mine was simply very, very out of practice.”",
    },
    {
      id: "xuanji_t_age",
      title: "Guessing his age",
      stage: "pact",
      text: "*She studies you over her cup with narrowed, amused eyes.* “Patriarchs, sect masters, one very old fox: every guest at this table has told me their age by the third pot. You never have.” *She pours.* “So I’ve guessed. Not from your face; your face is a lie, a lovely one. From how you wait. Young men wait like a kettle, all noise at the end. You wait like a spring under ice.” *A slow sip.* “And I’ve decided I don’t want to know. If you’re younger than me, I’m a scandal. If you’re older, I’m a fool who called you ‘young man’ for a year.” *Her bare foot finds yours under the table.* “Either way I’m enjoying myself far too much to have it settled. Keep it, my dear. It’s the only thing in the Sanctuary I haven’t had to manage.”",
    },
    {
      id: "xuanji_t_red",
      title: "Wearing red again",
      stage: "wed",
      text: "*She is lying on the cushions in the red robe from the wedding, loosely tied, her hair down over one shoulder, and she does not get up to pour, which is its own scandal.* “From the day I was named daughter of the springs, I wore green. Spring-keepers wear green and widows wear white, so for three years I wore green over white and thought it very tasteful.” *She plucks at the red silk.* “Widow Fu says it makes me look forty. I told her that was the point.” *She reaches up, catches your sash and draws you down beside her, unhurried.* “Song Heng liked me in green. I think he’d have liked this better; he always said I dressed like a woman waiting for permission.” *Her lips brush your jaw.* “I’m not waiting for anything now, husband. The tea’s on the brazier. Let it steep.”",
    },
    {
      id: "xuanji_t_second",
      title: "Her second spring",
      stage: "wed",
      text: "*Late, in the warm water of the private spring, her back against your chest and her head on your shoulder.* “In the villages, a widow who weds again has found her second spring. I poured the tea at those weddings for two hundred years and thought it a sweet saying, for other women.” *She laces her fingers through yours under the water.* “It isn’t sweet. It’s frightening. In the first spring you don’t know anything can end. In the second you know exactly, and you jump in anyway.” *She turns her head and kisses the inside of your wrist, slowly.* “I’ve buried a husband and two generations of friends, my dear. I mean to be very greedy with this.” *A low, warm laugh.* “Two hundred and thirty years, and I’ve finally learned greed. Hold still, husband. I’m practising.”",
    },
    // Asked only when it holds (game/realmHall.ts topicShown): her couple in the Concord.
    {
      id: "xuanji_t_huaqing",
      title: "Fourth picking",
      stage: "pact",
      req: { partner: "huaqing" },
      text: "*She pours three cups, sets the third at the empty end of the table, and this time it is not for Song Heng.* “Mm. Her Majesty’s. She will be late; the Upper Heavens object to her coming down, in writing, every time.” *She sips.* “Do you know she sent me a letter after the first visit? One line. ‘Fourth picking will be bitter. Do not serve it to me.’” *A slow, delighted hum.* “Every guest I ever poured for, young man, and not one of them told me what not to give them. They took whatever I poured and said thank you.” *She turns her cup.* “She files Lü’s objections in a lacquer box and waters a mulberry on your mountain with her own hands, and comes back with mud on the hem of a robe that cost a province.” *The lines at her eyes deepen.* “I am two hundred and thirty years old and I have started brewing tea I am not allowed to serve. Live loudly, he said. I had no idea it would be this undignified.”",
    },
  ],

  strolls: [
    {
      id: "xuanji_s_goats",
      placeId: "spring_gate",
      text: "*At the Spring Gate a goatherd is waiting with a goat under each arm and a grievance about a fence.* *Xuan Ji pours him tea before he can open his mouth, then pours a saucer for each goat and sets them on the step.* “Custom,” *she tells you, perfectly grave.* *The goats drink. The goatherd drinks. By the second cup he has forgotten the fence entirely and is telling you about his daughter’s wedding.* *Walking on, she slips her arm through yours.* “Nobody ever wrote that the goats must have tea,” *she murmurs.* “But nobody wrote that they mustn’t, and they make the most dreadful noise otherwise.”",
    },
    {
      id: "xuanji_s_ribbon",
      placeId: "groves",
      text: "*Ten steps into the groves she lets go of your hand.* “Your ribbon, young man.” *You look down; the green ribbon is gone from your wrist, and when you look up, so is she.* *The bamboo knocks softly all around you, and every path you take brings you back to the same leaning stalk.* *After the fifth time her voice comes from somewhere very close.* “You walk very nicely in circles. Song Heng used to look exactly like that.” *A hand finds yours out of the green, warm and amused, and ties the ribbon back on, slowly.* “There. Now you know how the Alliance’s envoys felt.” *She does not let go of your hand for the rest of the walk.*",
    },
    {
      id: "xuanji_s_orchids",
      placeId: "terraces",
      text: "*On the third terrace Widow Fu is knee-deep in a lotus channel and will not come out to greet the Sovereign, because her orchids are thirsty and he is not.* *Xuan Ji approves of this enormously.* *She knots her emerald skirts at the knee, steps into the warm mud beside the widow and holds out a hand to you.* “Boots off, young man. In the Sanctuary, standing on a bank in clean shoes is a confession.” *You plant orchid shoots until noon.* *When at last you straighten, the widow looks you over and announces that this one has good hands for roots.* *The Matron agrees, at length and in detail, until even Widow Fu blushes.*",
    },
    {
      id: "xuanji_s_mint",
      placeId: "terraces",
      text: "*At the top of the terraces, beside the pavilion kitchens, the Matron kneels in a short row of ordinary mint and begins to weed it herself, sleeves tied back.* *A gardener hurries over to help and is sent away with one look.* “My row,” *she tells you.* “The only one in the Sanctuary I don’t share.” *She pinches off a sprig, rolls it between her fingers and holds it under your nose.* “Smell. That’s the first thing I ever grew here.” *She tucks the sprig behind your ear, studies the effect and decides she likes it.* “Wear it to the pavilion. The petitioners will think it’s a new fashion, and by spring the whole valley will be wearing mint.”",
    },
    {
      id: "xuanji_s_dare",
      placeId: "conference_hall",
      text: "*The Pill Conference Hall is empty but for two apprentices daring each other at the hemp rope around the scorched ring.* *They see the Matron and freeze.* *Xuan Ji looks at the ring, then at them, then gathers her robes, steps over the rope and stands in the very centre of the blackened stones.* *She waits. Nothing happens.* “Mm. Not hungry today.” *She steps out again and drops a copper into each apprentice’s palm.* “Two dares Tang won’t be paid for. Tell him the Matron has taken over the trade.” *They flee, delighted.* *Only outside, when she lets out a long breath, do you notice that her hand was shaking.*",
    },
    {
      id: "xuanji_s_heartbeat",
      placeId: "spring_heart",
      text: "*She takes you down past the top step, which no visitor passes, carrying a lantern she does not need.* *The light below is green and slow, and the air is warm as breath.* *At the bottom she takes your hand and lays it flat on the living rock.* “Feel it?” *The beat comes up through your palm, slow and enormous.* “Lu counts it every morning. Twelve is a good year.” *She lays her own hand beside yours, closes her eyes and counts under her breath.* *When she opens them she looks faintly scandalised.* “Fourteen,” *she says.* “Mm. Don’t tell Lu. He’ll write it on the door.”",
    },
  ],

  regalia: {
    setName: "Regalia of the Emerald Springs",
    setDesc:
      "The Sanctuary has never had a crown; its lords were spring-keepers and formation masters, and what it calls regalia are the five things they wore to work. Matron Xuan Ji has gathered them from storehouse, clan chest and her own sleeve, because the Lord of the Emerald Springs ought to be dressed for the work.",
    weaponStyle: "flyingsword",
    pieces: [
      {
        slot: "weapon",
        name: "First-Grove Heartwood Sword",
        desc: "A flying sword cut from the heartwood of the first bamboo Song Heng ever planted, still faintly green at the core; it flies the hidden paths of his arrays, so a foe who chases it goes in circles until supper. Xuan Ji kept it wrapped in his formal robe for three years, and gives it to you because, she says, it has sulked in a cupboard long enough.",
        art: "A slender straight flying sword whose blade is polished green-gold bamboo heartwood with faint array lines glowing jade mint along it, a bamboo-node guard and a tassel of emerald silk, hovering slightly; cut out on a plain background, square icon.",
      },
      {
        slot: "head",
        name: "Spring-Keeper’s Dew Crown",
        desc: "A circlet of braided green copper set with drops of spring crystal that bead with fresh dew every dawn, worn by nine generations of the Sanctuary’s spring-keepers to taste the morning water. Xuan Ji has worn it for two hundred years and decided it is time someone else heard the springs first.",
        art: "A delicate circlet of braided green copper wire with small leaf shapes and clear spring-crystal drops beaded with dew, a single jade lotus bud at the brow; cut out on a plain background, square icon.",
      },
      {
        slot: "armor",
        name: "Robe of the Sixty Springs",
        desc: "A long armoured robe of deep emerald silk quilted over fine bamboo-fibre mail, the Sanctuary’s sixty springs embroidered across it as small rings, the bitter ones stitched in grey. Each time Elder Lu notches a spring sweet, the village aunties unpick its grey ring and sew it again in green.",
        art: "A long robe-armour of deep emerald silk quilted over finely woven bamboo mail, embroidered with sixty small rings like spring mouths, most in green and silver and a few in grey, jade toggles down the front; cut out on a plain background, square icon.",
      },
      {
        slot: "cape",
        name: "Mist-Weave of the Sunken Spring",
        desc: "A long cape of spirit-bamboo silk soaked a hundred days in the Spring Heart’s pool, so it breathes warm steam on the coldest night and hides its wearer in a drift of mist. Song Heng had it made for her the winter they married; she wore it at the Spring Gate the night they took him, and gives it to you so it can be worn somewhere happier.",
        art: "A long flowing cape of translucent bamboo-green silk with soft steam rising from its folds, a jade bamboo-leaf clasp and a hem embroidered with faint ripples in jade mint; cut out on a plain background, square icon.",
      },
      {
        slot: "hands",
        name: "Gloves of the First Cup",
        desc: "Fingerless gloves of soft green deerskin with palms of heat-proof lotus silk, made for lifting a kettle off the brazier without a cloth; any cup poured in them calms a quarrel, and any fist closed in them cracks stone. She had them made for you in secret, because a lord of the Sanctuary pours the first cup, and she has seen how you hold a kettle.",
        art: "A pair of fingerless gloves of soft green deerskin with pale lotus-silk palms, bamboo-leaf stitching and a small jade bead on each wrist cord; cut out on a plain background, square icon.",
      },
    ],
  },
};
