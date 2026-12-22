// Saintess Xing Lan's court as a place you walk into: the Starfall Celestial Court (see types.ts).
// Written to match docs/STORY_BIBLE.md, her court in data/domains/courtsB.ts and her pack in companions/packC.ts.
// Her book's colours: violet #4f3d8f, lavender #b9aaf0, frost-silver; glyph 星.

import type { RealmHallDef } from "./types";

export const REALM_HALL_STARFALL_CELESTIAL_COURT: RealmHallDef = {
  realmId: "starfall_celestial_court",
  companionId: "xinglan",
  hallName: "The Hall of the Open Dome",
  hallDesc:
    "The Last Stair ends beneath a dome of pale crystal that no longer closes: its great shutters stand folded back, and the night pours in over a floor inlaid with every constellation in silver. Astrolabes turn slowly overhead, throwing rings of lavender light across the cushions where the Saintess holds court, while the old mandate charts hang dark along the walls under black silk. Somewhere a star-maiden is counting meteors under her breath, and stopping herself.",
  hallArt:
    "The Hall of the Open Dome in the Starfall Celestial Court, 9:16, empty: a vast circular observatory of pale crystal whose dome stands folded open to a deep violet sky streaked with falling stars, silver astrolabes turning in the air above a floor inlaid with silver constellations, dark mandate charts veiled in black silk along the walls, a low dais of white cushions at the centre. Palette of deep violet (#4f3d8f), lavender (#b9aaf0) and frost-silver; cold starlight, frost creeping along the crystal ribs, a hush like falling snow.",
  throneArt:
    "Saintess Xing Lan seated on a low silver star-throne beneath the open dome, 9:16, in white court robes with silver thread and a frost-silver circlet, a star-chart open across her knees and a brush in her fingers, looking up from it with cool, faintly amused attention. Meteors fall through the violet sky behind her and the astrolabe rings cast lavender light over her; the glyph 星 is worked in silver into the throne’s back.",
  chamberArt:
    "Xing Lan alone with the Sovereign in her private room at the top of the Lamp Tower, 4:5, at ease: she sits on cushions by a tall frosted window with her hair unbound and her bare feet tucked under her, in a loose white robe, reading him a margin from an old book while he lies with his head by her knee. One old clay lamp burns warm in the window against the violet night; scrolls, a teapot and silver star-charts scattered round them, a quiet, private, tender mood.",

  places: [
    {
      id: "stair",
      name: "The Last Stair",
      glyph: "階",
      desc: "A stair of pale crystal climbs out of the cloud sea to the observatory, every step ringing faintly underfoot like struck glass. At the top, where the starlight begins, Heaven’s Daughter once stood to receive the heroes sent to claim her.",
      notes: [
        "The Court’s charts give the Last Stair nine hundred and ninety-nine steps, and every Son of Destiny for five centuries climbed them to claim Heaven’s Daughter as his bride. The Saintess met each one at the top and recited his speech a breath before he made it. Pilgrims still climb for luck, and a stall halfway up sells candied hawthorn to the ones who do not make it.",
        "Look closely and the steps are scratched with small marks: the star-maidens cut one wherever a hero turned back. The four hundred and twelfth is nearly worn through, because that is where most of them heard her reciting their speech and understood. One suitor left his sword there in his hurry; it has barred the kitchen door ever since, and the cooks say it has never cut anything so useful as a radish.",
        "There is a thousandth step. Heng’s predecessor had it cut at the very top so that Heaven’s Daughter would meet her destined hero on a round number, as the Script likes, and for five hundred years she stood on it to greet every one. The day her lord climbed, she stepped down onto the nine hundred and ninety-ninth without thinking, to meet him one step sooner. “The first place I ever stood that nobody had put me,” she says, and she has forbidden the masons to tell anyone which step is which.",
      ],
      art: "The Last Stair of the Starfall Celestial Court, 16:9: an immense stair of pale translucent crystal rising out of a violet cloud sea toward a silver observatory dome far above, meteors streaking a deep violet sky, frost glittering along the step edges. Cold lavender and silver light, dizzying height and solitude; one tiny white figure far off at the very top.",
    },
    {
      id: "gallery",
      name: "The Astrolabe Gallery",
      glyph: "儀",
      desc: "A long gallery hung in the void, where silver astrolabes turn between the great mandate charts like ships between their sails. The charts are dark now, and a row of plain wooden chairs stands before them.",
      notes: [
        "For ten thousand years the Court read Heaven’s mandate here, one chart for each province, re-inked every solstice with powdered starsteel; it was here that Grand Astrologer Heng made his last stand. Since the charts stopped speaking for Heaven, astrologers come from a hundred sects to sit before them in disbelief, and the Saintess keeps chairs for them. The gallery records how long each one sits: the longest so far is eleven days, by a diviner of the Bamboo Sanctuary who left a poem on the seat.",
        "The charts are not quite dead. On the chart of the Nine Provinces one small light still moves, and it is always wherever the Sect Master happens to be; the apprentices bet on where it will turn up next, and Star-Maiden Rou keeps the book. The Saintess knows all about the betting, holds a standing wager on Cloudpeak, and wins it more often than she will admit.",
        "Behind the fourth chart from the end, low down where a child could reach, the silver panel is scratched with a tally of three hundred and twelve marks. She made them at nine, the year the stars began to talk to her, one for every hero the charts promised her to, and she stopped only because the panel ran out. She has never let anyone polish it. She asked her lord, once, to count the marks with her, and then to stop at the same place.",
      ],
      art: "The Astrolabe Gallery of the Starfall Celestial Court, 16:9: a long open gallery floating in the starry void, great silver astrolabes turning between towering dark mandate charts stretched like sails, a row of plain wooden chairs before them; on one chart a single point of light glows. Violet night, lavender and silver highlights, frost on the brass rings, solemn and strange; no people.",
    },
    {
      id: "tower",
      name: "The Lamp Tower",
      glyph: "燈",
      desc: "A slender tower of glass and silver at the Court’s highest point, where Heaven’s Daughter was kept for her protection for five hundred years. Its door stands open on a wedge of raw starsteel, and a single lamp burns in its top window.",
      notes: [
        "Grand Astrologer Heng sealed the Saintess in this tower and called it protection; she read every chart in the Court from its windows. By his rule a lamp burned in the highest window day and night, so that the whole Court could see Heaven’s Daughter was still where she belonged, and the boatmen of the cloud sea steer by it to this day. She has had the door wedged open with a lump of raw starsteel, and nobody is allowed to move it.",
        "Her friends will tell you she still trims the lamp herself every evening, though nobody keeps her there now. What they whisper is that it no longer faces the Court: she has turned it in its bracket to face south, toward the village of her birth, where another lamp is lit for her every New Year. “It isn’t an answer,” she says. “It’s a draft of one.”",
        "For five hundred years Heng brought her books every week, each approved by the Court. Every so often one had a single page folded down, always at the place where a prisoner escapes: a hundred and four folded pages in all, across histories, novels and a treatise on locks. She has never known whether the old man meant it, has never asked him, and keeps the hundred and four books on one shelf with their spines turned to the wall, where only her lord has been shown them.",
      ],
      art: "The Lamp Tower of the Starfall Celestial Court, 16:9: a slender tower of frosted glass and silver ribs rising above crystal terraces against a deep violet starfield, its door standing open on a glittering lump of raw starsteel, one warm old lamp burning in the highest window, the only warm light in a cold silver night. Lavender and silver, frost patterns on the glass, quiet and lonely; no people.",
    },
    {
      id: "terraces",
      name: "The Meteor Terraces",
      glyph: "隕",
      desc: "Broad terraces of pale crystal step down the Court’s outer edge, pocked with smoking craters where last night’s stars came down. By dawn the extractors are already at work, cutting starsteel from the glassy hollows.",
      notes: [
        "Meteors fall on the outer terraces every night, and by morning the Astrolabe Meteor Extractor has cut astral starsteel and void crystal from the craters. Astral Archivist Lian keeps the harvest ledger, and by the Saintess’s decree the first starsteel of every season goes to Cloudpeak’s forges. The crater rows are worked like fields and named like them: the Long Furrow, the Cracked Bowl, Old Heng’s Temper.",
        "The extractors keep a custom from the astrologers: the first piece cut from every crater is thrown back over the edge into the void, ‘for the star that missed’, so the sky never feels cheated. Archivist Lian pretends to disapprove and enters each one in the ledger as ‘lost to breakage’. There are eleven thousand such entries, and the Saintess has read every one.",
        "No chart ever explained why the stars fall here and nowhere else. The answer sits in the extractor’s great lodestone, whose core is the star that fell into a southern village five hundred years ago, carried up from the crater by Heng’s predecessor once the child had been taken to the Court. Every meteor over Starfall is drawn down by the star she was born under. She could have the core taken out, and will not: “It’s the only thing of mine,” she says, “that was ever allowed to call anything home.”",
      ],
      art: "The Meteor Terraces of the Starfall Celestial Court at dawn, 16:9: broad crystal terraces stepping down into a violet cloud sea, pocked with glassy smoking craters glowing faintly lavender, silver extractor frames and chains over the hollows, a huge dark lodestone on its scaffold at the far end, a last meteor streaking the paling sky. Cold silver and lavender with pale gold at the horizon; one small extractor far off.",
    },
    {
      id: "village",
      name: "Fallen Star Village",
      glyph: "蘭",
      desc: "A village of grey-tiled houses on the Court’s southern shore, built round a still pond that was once a crater. Orchids grow thick along its banks, and one window always has a lamp in it.",
      notes: [
        "Five hundred years ago a star fell into this village, and in the crater lay a newborn girl, unburned; the Court took her at six. The crater has filled with water since, and the orchids round its rim bloom white on meteor nights and sell in the Citadel markets as star-orchids. Every New Year the village lights a lamp for the girl it lost.",
        "For five hundred years the Court forbade the village to speak her name, so they spoke of ‘the orchid in the crater’ instead, and children here still learn to tend the orchids before their letters. A girl born on a meteor night is called Orchid for her first day, for luck. The lamp is lit by a different house each year from a rota kept in a wooden book, and the families quarrel all winter over whose turn it is, because whoever lights it is said to share her luck.",
        "The lamp is her mother’s. It is a cheap clay lamp shaped like a toad, which her mother made and lit the first New Year after the Court took her little toad away, so that the child could find her way home; when she died, the village promised to keep it burning. Xing Lan watched its light from her tower for five centuries without ever knowing its shape, and when she learned it, she tells her lord, she sat down in the snow and could not get up for some time.",
      ],
      art: "Fallen Star Village on the southern shore of the Starfall Celestial Court, 16:9: grey-tiled village houses round a still round pond that was once a crater, white orchids thick along its banks glowing faintly, snow on the roofs, a violet night sky with a meteor falling over the distant silver spires of the Court, one small clay lamp burning in a window. Lavender, silver and soft warm lamplight; tender and homely; no people.",
    },
  ],

  topics: [
    {
      id: "xinglan_t_charts",
      title: "What the charts were for",
      stage: "aligned",
      text: "*She glances down the gallery at the dark charts, then back at you, unimpressed.* “You’re going to ask whether I miss them.” *She sets down her cup.* “No. Here’s what they were for. Each chart showed one province, and on it, in gold, the people Heaven meant to matter: the heroes, the great clans, the girls who would be won. Everyone else was grey. Ten thousand years of grey, Sect Master. Farmers, cooks, the man who mends the astrolabes. The charts never had room for them.” *She taps the table.* “The Court read out the gold to every sect that paid and called it Heaven’s will. I read the grey, under the blanket, the way other girls read romances.” *A thin, cool smile.* “Now everything is grey. My apprentices are in despair. I’ve never found the sky so readable.”",
    },
    {
      id: "xinglan_t_suitors",
      title: "The heroes at the stair",
      stage: "aligned",
      text: "“Ninety-six,” *she says, before you have finished asking.* “Ninety-six heroes in five hundred years, nineteen this century; Heaven has been sending them faster, as if it’s worried.” *She counts on cold fingers.* “Forty-one said ‘Fairy, the stars have sent me to you.’ Twelve recited poetry. One brought his mother. I liked her; she agreed with me about him.” *Her eyes narrow, remembering.* “The worst were the kind ones. They meant it. The Script had written them to mean it, and they never knew.” *She looks at you sidelong.* “You’re the first man who climbed that stair without wanting to win me. You wanted to talk. Do you know how insulting that was?” *A pause.* “I haven’t recovered. Sit down. Insult me again.”",
    },
    {
      id: "xinglan_t_lost",
      title: "The three she lost",
      stage: "sworn",
      text: "*She lets the silence stand, a margin with nothing written in it yet, turning her cup until the tea goes cold.* “Bao kept the Court’s horses. Three hundred years ago he saddled the grey mare and held her at the foot of the stair for me, and I got as far as the cloud sea. Lu Wen argued with my prophecies for forty years, lost every argument, and forged me a travel pass inside the last one. Mei-mei braided my hair every morning for three years and sang badly, and one night she hid me in a laundry cart. I never learned her real name.” *Her voice stays crisp; her hands do not.* “Each time, the Script corrected the page. A fall from a horse. A fever. A comet nobody had predicted, landing on one girl.” *She sets the cup down.* “After Mei-mei I stopped letting anyone help, Sect Master. I was very good at it, for a hundred years.” *She looks at you at last.* “You’re making it difficult. I find I don’t mind.”",
    },
    {
      id: "xinglan_t_moqing",
      title: "Mo Qing’s silence",
      stage: "sworn",
      text: "“I forgave him the blindfold years ago,” *she says.* “That was his own business. He saw the end of every era written in the stars and decided he’d rather not look. Sensible.” *She folds her hands.* “The silence is harder. He taught me to read the sky when I was six. He knew what Heaven meant to make of me, and for a hundred years he let me find it out alone, a page at a time.” *She watches the astrolabes turn.* “He comes to the Court now and sits on the bench by the stair, and we drink tea. He doesn’t apologise any more; I asked him to stop, because he was getting far too good at it.” *A faint, reluctant smile.* “Last week he told me a joke. It was terrible, and I hadn’t foreseen it. I think that was the apology.”",
    },
    {
      id: "xinglan_t_margin",
      title: "The line in the margin",
      stage: "pact",
      text: "*She takes a folded paper from her sleeve, soft as cloth from handling, and smooths it on your knee: four words, copied in her own hand.* ‘And the villain refused.’ “I copied it the first night I found it,” *she says.* “I was nineteen. I’d read every page of Heaven’s draft by then and every one ended the same way, and here was one line somebody had saved from a fire. Five hundred years I read it before I slept.” *She traces the letters.* “I used to wonder whose hand hid it. I compared it with every archive in the Court.” *She folds it again and tucks it, quite deliberately, inside your robe, over your heart.* “I’ve stopped needing to know, my lord. Keep it there. I don’t need to read it any more.”",
    },
    {
      id: "xinglan_t_star",
      title: "The star we named",
      stage: "pact",
      text: "“You want to know where I filed it.” *She looks pleased with herself, which on her is a very small movement of the mouth.* “Rou’s catalogue, the one Heaven will never see. Page one. There was nothing on page one before; the Court’s catalogues always began on page two, because page one belonged to Heaven.” *She leans her head back to look at the dome, where your star burns small and steady beside hers.* “Every astrologer in the Nine Provinces has written to ask its name. I answer each of them personally: ‘Unpublished.’” *A faint flush.* “Mo Qing lifted his blindfold to see it, that night. I didn’t tell you he wept. I’m telling you now, my lord, because it isn’t written anywhere, and I wanted someone besides me to know it.”",
    },
    {
      id: "xinglan_t_almanac",
      title: "An almanac of ordinary days",
      stage: "wed",
      text: "*She has ink on her fingers and a stack of pages on the cushion beside her, and she doesn’t hide them when you come in, which is new.* “An almanac,” *she says.* “Rain, tides, frost, harvests. For every village in the Nine Provinces, the ordinary weather of ordinary days.” *She hands you a page: the southern shore, next spring, a good year for orchids.* “The Court spent ten thousand years telling the world who would be a hero. I’d like it to spend the next ten telling a farmer when to plant.” *She takes the page back, then your hand, and pulls you down beside her.* “You’re in it, husband. Page forty. ‘Expected: frequently. Weather: warm.’” *She kisses your knuckles.* “I haven’t read ahead. I’m guessing.”",
    },
    {
      id: "xinglan_t_unforeseen",
      title: "What she still can’t foresee",
      stage: "wed",
      text: "“A list?” *She lies back on the star-cushions under the open dome, considering.* “Your kisses. Still, after all this time; it’s outrageous. Which side of the bed you’ll take; you change it to spite me. Whether you’ll laugh at my jokes or only look at me in that way that’s worse.” *Her cold, clever fingers find the edge of your sleeve and begin, quite slowly, to undo it.* “What your hands will do next. That one I’ve stopped trying to read altogether.” *She tilts her face up to yours, a pleased flush across her cheeks, the meteors falling silver behind her.* “Five hundred years I knew the end of everything, husband. Tonight I’d like not to know the end of this.” *She pulls you down by the sleeve.* “Begin anywhere. Surprise me.”",
    },
    // Asked only when they hold (game/realmHall.ts topicShown): how Heaven's Daughter left the Script (ch10), her couple.
    {
      id: "xinglan_t_chain",
      title: "The pale ring on her wrist",
      stage: "sworn",
      req: { anyFlag: ["xing_lan_unbound"] },
      text: "*She turns her wrist up in the starlight. Where the golden chain sat for five hundred years there is a band of paler skin, fading at the edges like a tide line.* “Rou measures it every morning. It’s narrower by a hair each week.” *She sounds like a scholar reporting a comet.* “When it’s gone, there will be nothing on me that Heaven put there. I’ll be a woman who gets older and freckles in summer and has to squint at small print.” *She drops the wrist into her lap.* “I begged that chain off for a century. Every reading I did, I looked for the day it broke. I never once found you in any of them.” *A small, cool smile.* “You weren’t written. So you couldn’t be foreseen. So when you cut it, the sky had nothing to say.” *She tilts her head.* “It was the quietest moment of my life. I’d like another one, please. Sit there and say nothing I can predict.”",
    },
    {
      id: "xinglan_t_market",
      title: "Two coppers short",
      stage: "sworn",
      req: { anyFlag: ["xing_lan_harvested"] },
      text: "“I asked you to take it.” *She says it firmly, as if someone had argued.* “Heaven’s fortune, five hundred years of it, poured into me like wine into a cup nobody asked. I asked you to take it and keep it where the sky can’t reach, and you did.” *She holds up two copper coins.* “I went to the river market yesterday. Nothing happened. No prince fell off his horse at my feet; no hermit pressed a sword into my hands; no comet. A fishwife shortchanged me by two coppers.” *She sets them on the table between you with great ceremony.* “I’m going to have them set in silver. The first thing that ever happened to me by accident.” *Then, more quietly:* “You’re carrying it, though. All that luck. I read your star last night and it’s heavier.” *She lays her cool hand over yours.* “Tell me when it’s too much. I know exactly what it weighs.”",
    },
    {
      id: "xinglan_t_lies",
      title: "This week’s omens",
      stage: "sworn",
      req: { anyFlag: ["xing_lan_allied"] },
      text: "*Her desk is buried in star-charts, every one annotated in two inks: hers in silver, and yours, in black, rather worse.* “This one’s your death in battle,” *she says, tapping it.* “Very affecting. Heaven read it twice.” *Another.* “Your repentance, with a comet. And this one is a goat. I drew it to see whether anyone was checking.” *She leans back, enormously pleased.* “Nobody was.” *She folds her hands.* “Two readers, one Script. Five hundred years I told the Court exactly what Heaven wanted, beautifully, in perfect metre. Now I lie to Heaven in the same metre and it never notices the difference.” *A cool, sidelong look.* “I was always very good at my work, {name}. I simply never had a client I liked.” *She slides a blank chart across to you.* “Your turn. Make it something dreadful. Mo Qing has started reading them for fun.”",
    },
    {
      id: "xinglan_t_funeral",
      title: "Her own funeral",
      stage: "sworn",
      req: { anyFlag: ["ch10_xing_lan_ended"] },
      text: "“I went to my own funeral.” *She says it as one might mention a pleasant dinner.* “Third row, veiled. Mo Qing gave the eulogy; he was very good. He said I had read the end of every story but my own.” *She turns her teacup.* “I cried twice. I’d no idea he thought that about me.” *She sets the cup down.* “You staged it beautifully. The Script closed my book and stopped watching, because nobody writes about a dead woman.” *She looks out at the astrolabes turning in the void.* “For five hundred years every hour of my life was on a page somewhere. Now there are no pages. I sat in the observatory last night for three hours doing nothing, and nothing recorded it.” *A small, astonished laugh.* “I’ve never had so much privacy. I don’t know what to do with it. Stay a while and help me waste some.”",
    },
    {
      id: "xinglan_t_chiyue",
      title: "Same step, next month",
      stage: "pact",
      req: { partner: "chiyue" },
      text: "*There is a jar of candied hawthorn on the observatory desk, half empty, and a goblet of scarlet glass she plainly did not buy.* “She brings them,” *she says, without looking up.* “Every month. Same step at the top of my stair. We argue about mountains.” *She turns a page.* “Heaven’s favourite daughter and Heaven’s oldest enemy. The Script wrote her death and my wedding three lines apart. I used to read those lines and think they were about different women.” *She finally looks up, cool and slightly flushed.* “She tells me I correct people too much. I tell her she sends mountains as greetings. Then she brings hawthorn, and I correct the way she plants lilies, and she lets me.” *A pause.* “I can’t foresee her any more than I can you. Two unforeseeable people, {name}. I used to think that would be frightening. It’s mostly very loud.”",
    },
  ],

  strolls: [
    {
      id: "xinglan_s_hawthorn",
      placeId: "stair",
      text: "*Halfway down the Last Stair the hawthorn seller waves a stick of candied fruit at you both like a banner.* *Xing Lan stops, buys two, and hands you one without comment.* “You bribed my outer-court children with these,” *she says, biting precisely.* “I’m confiscating the habit.” *A pilgrim coming up stops dead at the sight of Heaven’s Daughter with a sticky mouth.* *She looks him over, cool as frost.* “You’ll say ‘Saintess, forgive me.’ Then you’ll bow.” *He bows. She sighs.* “Every time. Sect Master, say something unpredictable to him, would you? He looks starved for it.”",
    },
    {
      id: "xinglan_s_wager",
      placeId: "gallery",
      text: "*In the Astrolabe Gallery three apprentices are crouched before the chart of the Nine Provinces, arguing over a ledger.* *They scatter when they see you. Xing Lan picks up the ledger, reads it, and raises an eyebrow.* “Four to one that you’d be here tonight, Sect Master. Someone has made a small fortune.” *On the dark chart a single point of light has moved to the gallery, and sits, rather smugly, on the spot where you stand.* *She turns a page.* “Rou. Of course it’s Rou.” *A pause.* “Put me down for Cloudpeak next week. Don’t tell her I asked.”",
    },
    {
      id: "xinglan_s_wick",
      placeId: "tower",
      text: "*At the top of the Lamp Tower she trims the old lamp’s wick with silver scissors, as she has every evening for five hundred years.* “Heng used to send a boy up to check it was lit,” *she says.* “I used to put it out to see how long he took. Four minutes, at best.” *She snips. The flame steadies.* “I stopped once the boy started crying.” *She sets the scissors down and looks south through the glass, where the dark is very large.* “Stand there. No, there. Your shadow’s in the window now.” *She folds her arms, satisfied.* “Let them wonder.”",
    },
    {
      id: "xinglan_s_unforeseen",
      placeId: "terraces",
      text: "*Night on the Meteor Terraces, and the sky is busy.* *Xing Lan walks the crater rows with her hands behind her back, naming each star a heartbeat before it lands.* “Long Furrow. Cracked Bowl. Cracked Bowl again; it’s popular.” *Then one comes down twenty paces away, on bare crystal where nothing has ever fallen, and showers you both with lavender sparks.* *She stares at it.* “That one wasn’t anywhere.” *The foreman of the extractors comes running with his tongs and stops when he sees her face.* “Leave it,” *she tells him, and takes your arm.* “Let it cool on its own. I’d like to see what it becomes.”",
    },
    {
      id: "xinglan_s_breakage",
      placeId: "terraces",
      text: "*At dawn Astral Archivist Lian meets you at the head of the terraces with the harvest ledger and an expression of great innocence.* “Nine crates for Cloudpeak, my lord. And three pieces lost to breakage.” *Behind the archivist an extractor flings a bright shard over the edge into the void.* *Xing Lan watches it fall, sparkling, until it is smaller than any star she has catalogued.* “Breakage,” *she agrees gravely, and signs.* *When the archivist has gone she leans close to you.* “They think I don’t know. It’s the only lie on the Court’s books I’ve ever enjoyed reading. Don’t you dare correct it.”",
    },
    {
      id: "xinglan_s_ricecake",
      placeId: "village",
      text: "*The old woman at the pond’s edge knows her at once, and does not kneel; she pushes a warm rice cake into Xing Lan’s hands instead, as if she were a girl late home.* “Too thin. The Court never fed you.” *Xing Lan, who has stared down a hundred heroes, answers in a very small voice.* “Yes, Granny.” *The old woman squints at you.* “And this one? Is he the one who keeps her up reading?” *You admit it.* *She nods and pats Xing Lan’s cheek.* “Good. A girl should be kept up by something better than stars.” *Xing Lan goes scarlet to the ears and eats her rice cake very slowly.*",
    },
  ],

  regalia: {
    setName: "Regalia of the Uncatalogued Star",
    setDesc:
      "The Starfall Court’s treasures, chosen and remade by the Saintess herself: starsteel, frost-silver and humble village things, each with a history no chart foresaw. She gives them to the one man she cannot read, so that Heaven will find him just as hard to read.",
    weaponStyle: "flyingsword",
    pieces: [
      {
        slot: "weapon",
        name: "Unforeseen, the Meteor-Thread Sword",
        desc: "Forged from the first star to fall after the mandate charts went dark, which came down on bare crystal where no chart said anything could; the extractors drew it into a blade as thin as a page and folded it nine hundred times. It flies a path not even its wielder can predict, which is why she gave it to the only man she cannot.",
        art: "A slender flying sword of pale violet starsteel, thin as a page, a faint meteor trail of lavender light streaming from its point, frost-silver guard and a tiny silver 星 glyph on the hilt, cut out on a plain background.",
      },
      {
        slot: "head",
        name: "Circlet of the Southern Lamp",
        desc: "A band of frost-silver set with a shard of glass from the Lamp Tower’s highest window, which held five hundred years of lamplight and still glows faintly at dusk. Star-Maiden Rou set it the night the tower door was wedged open, and the Saintess says it should be worn by someone who goes home.",
        art: "A delicate circlet of frost-silver points like icy starlight, set at the brow with a single shard of old glass glowing a warm lamp-gold, cut out on a plain background.",
      },
      {
        slot: "armor",
        name: "Mail of the Sulking Wolf",
        desc: "Starsteel rings worked into the stars of the Wolf constellation: star-guard mail that Bao the stableman took off its peg to wear the night he held her horse at the foot of the stair. It came back to her without him, and she has kept it polished for three hundred years. She gives it to the one man she trusts to bring it back, and says the Wolf has sulked ever since.",
        art: "A fitted coat of fine silver-violet starsteel mail, its rings worked into the stars of a wolf constellation picked out in brighter silver across the chest, frost-pale edges, cut out on a plain background.",
      },
      {
        slot: "cape",
        name: "Mantle of the Margin",
        desc: "Violet silk embroidered by every star-maiden in the Court with stars that appear in no catalogue, and along the hem, in four hundred different hands, the line ‘and the villain refused’. The Saintess issued a decree against the embroidery fashion and then had this made from the scraps.",
        art: "A long flowing mantle of deep violet silk scattered with tiny embroidered silver stars in no known pattern, its hem bordered with a band of fine silver calligraphy, lavender lining, cut out on a plain background.",
      },
      {
        slot: "hands",
        name: "Gloves of the Crater Smith",
        desc: "Heavy smith’s gloves, scorched at the fingertips, worn by the village blacksmith who climbed into a smoking crater five hundred years ago and lifted out a newborn girl. The village sent them up with her swaddling cloth; she has had them lined with starsteel, because they carried her once and should carry him now.",
        art: "A pair of old grey leather smith’s gloves, scorched dark at the fingertips, re-lined and cuffed with fine violet starsteel scales and silver stitching, humble and precious, cut out on a plain background.",
      },
    ],
  },
};
