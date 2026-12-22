// The Concord's couples, part B (see ./types.ts): Matron Xuan Ji and Empress Hua Qing, two women the Script widowed
// a line at a time (Song Heng's verdict dated early, Wen Jue's thread cut a thousand years ahead); and Saintess Xing
// Lan and Matriarch Chi Yue, Heaven's prize and the witch at the top of the stair, whose death and wedding the Script
// wrote three lines apart. Canon: realmNights/<id>.ts, realmHalls (emerald_bamboo_sanctuary, immortal_citadel,
// starfall_celestial_court, crimson_eclipse_abyss), unwritten/unwrittenE.ts + unwrittenH.ts, companions/lifeH.ts
// (the mountains, the goat, “Same refusal”).

import type { ConcordSceneDef } from "./types";

export const COUPLES_B: ConcordSceneDef[] = [
  /* ============================================================ Xuan Ji & Hua Qing · the spark */
  {
    id: "couple_xuanji_huaqing_1",
    kind: "couple",
    members: ["xuanji", "huaqing"],
    title: "Third Picking",
    place: "The Sanctuary’s Tea Court",
    pages: [
      `*The tea court under the Sunken Spring Pavilion is at its busiest: a farmer, a widow with a lawsuit, a spring orphan with a scalded hand. Then the Phoenix Guard comes up the spring path in gold, Grand Chancellor Lü behind them with a portfolio of pill orders, and behind him the Empress of the Upper Heavens, who has not come below the clouds on business in three thousand years.* *The benches empty in one bow.* *Matron Xuan Ji does not rise. She is pouring.* “Mm. Sit, Majesty. There’s room by the young man.” *She fills the widow’s cup, then the orphan’s, then the farmer’s, and only then the Empress’s.* *Lü makes a sound like a kettle.* *You watch Hua Qing watch the order of the cups, and say nothing at all.*`,
      `*Hua Qing lifts the cup and does not drink. She holds it beneath her nose with her eyes half closed, the way you have only ever seen her hold a leaf in her cloud-garden when she believes no one is looking.* “Mulberry,” *she says.* “Hill-grown, not terraced. Dried in the shade. Third picking, last autumn.” *Xuan Ji sets down the pot.* “Second picking, Majesty.” “Third. The second is sharper at the back of the tongue.” *Nobody has corrected the Matron about a leaf in two hundred years. Elder Herbalist Lu is sent for the jar with the face of a man walking to his own trial. He comes back, reads the label, and swallows.* “Third, Matron.” *Xuan Ji looks at the Empress as if a stranger had walked in wearing a face she ought to know. Then she laughs, low and warm, into her sleeve.* “Mm. Well.”`,
      `*They settle the pill orders in a quarter of an hour, which Lü will later describe in writing as unseemly. The Empress names a price; the Matron names half of it and a hospital for the lower Citadel; the Empress says double, and the hospital; the Matron calls it extortion in the wrong direction, and they shake on it.* *Then Xuan Ji lifts the pot and fills the Empress’s cup a second time.* *You have known her since the receipts for water. She never pours a second cup for a first guest. Lu knows it too; he has stopped breathing.* *Hua Qing looks down at the tea, up at the Matron, and then, very briefly, at you, as if checking a clause.* *Later, on the steps, her thumb is still moving round the rim of the cup she has forgotten to give back.*`,
      `*At the foot of the spring path she stops.* “My mother sorted leaves by smell. It was the only thing she taught me that the Citadel had no use for, so I kept it.” *Her voice is level as a census.* “No one has served me a leaf I could name since I was twenty. They serve me what is expensive.” *A pause.* “Last month I found her husband’s verdict in Cang’s archive, villain. Song Heng. Signed a month before he was accused.” *The cup goes still in her fingers.* “Wen Jue’s thread was cut a thousand years before the boy meant to console me was born. Hers was dated a month early. The Script is consistent; I will grant it that.” *She looks back up the path, where green steam rises from the pavilion.* “She laughed when she was wrong. In three thousand years I have never once seen anyone do that in my presence.”`,
    ],
    ask: `“She poured for a widow and a scalded boy before me, corrected my leaf, and then poured me a second cup I did not ask for. You know her, villain: was I insulted, or chosen?”`,
    answers: [
      {
        label: "“Both. That is her welcome.”",
        tone: "righteous",
        reply: `*She considers it as she would a treaty with two seals.* “Both.” *A slow nod.* “The widow first, because she was hurt. The boy, because he was scalded. The Empress last, because she could bear it.” *She looks at the cup.* “In three thousand years no one has judged that I could bear something and then simply let me.” *Dry, and not quite:* “It is very restful. I find I resent it.” *She tucks the Sanctuary’s cheap green-glazed cup into her sleeve as if it were a seal of state.* “I shall have to return this in person. To send it by a clerk would be a discourtesy.” *She is already looking up the path.*`,
        warms: "huaqing",
      },
      {
        label: "“Chosen. She never pours twice.”",
        tone: "demon",
        reply: `*Her face does not move. Her hand on the cup does.* “Never.” *You tell her: two hundred years of envoys, ministers and Alliance elders, and not one second cup on a first visit. You had one because you were insolent. She had one because the Matron wanted her to stay.* “Villain.” *Very quietly.* “You should not tell a woman a thing like that at the bottom of a staircase.” *Above you, on the pavilion steps, Xuan Ji stands with a paper packet in her hand, watching the Empress the way she reads a spring by its colour.* *She comes down with it, unhurried.* “Third picking, Majesty. You were right.” *She presses it into the Empress’s hand.* “Mm. It suits you, being right about small things.”`,
        warms: "xuanji",
      },
      {
        label: "“Go back for a third cup.”",
        tone: "neutral",
        reply: `*She stares at you.* “A third.” *She weighs it like a clause no minister would dare to draft.* “That would be greedy.” *You agree that it would.* *The Empress of the Upper Heavens looks up the spring path. Then she hands her portfolio to Lü without looking at him and climbs back alone, in court silk, past the stunned benches, and sets her empty cup down on the Matron’s table.* *Xuan Ji regards it, and her, over the rim of her own.* “Mm. A third, Majesty?” “If it would not be an imposition.” *Xuan Ji lifts the pot.* “It would. Sit.”`,
      },
    ],
    close: `*The Phoenix Guard waits at the foot of the path until the shadows turn, and Lü writes three objections on one sheet and tears them up. When the Empress comes down at last she carries a packet of third-picking mulberry tied with green string, and gives it to no servant.* *A week later the Sanctuary’s post brings a letter in a hand like engraved jade. It says only: ‘Fourth picking will be bitter. Do not serve it to me.’* *Xuan Ji reads it twice, and puts the kettle on.*`,
  },

  /* ============================================================ Xuan Ji & Hua Qing · the courting */
  {
    id: "couple_xuanji_huaqing_2",
    kind: "couple",
    members: ["xuanji", "huaqing"],
    title: "A Memorandum on Tea",
    place: "The Mystic Herb Terrace, Cloudpeak",
    pages: [
      `*The gardeners have been behaving strangely for a month, so you come down to the Mystic Herb Terrace before dawn, and find a mulberry sapling where none grew: a common lowland kind, staked with jade, plainly smuggled down from above the clouds.* *Kneeling beside it in the wet earth, in a plain grey robe, with a watering can, is the Empress of the Upper Heavens. Beside her, in green, is Matron Xuan Ji.* “You’re drowning it,” *Xuan Ji is saying.* “Mm. It’s a tree, Majesty, not a petitioner.” *Hua Qing pours a little more, deliberately.* “I have watered mulberries since before your Sanctuary had a name.” *They see you at the same moment. Neither gets up.* *The Empress sets down the can with great dignity.* “Neutral ground. We agreed upon it. Your gardeners were sworn to silence.” *A pause.* “Badly.”`,
      `*She rises, wipes her hands, and draws a folded paper from her sleeve, because in the Upper Heavens nothing that matters is said before it is written.* “A memorandum.” *She reads in her census voice.* “Article One. The Empress of the Upper Heavens intends to court the Matron of the Emerald Bamboo Sanctuary. Article Two. In the open, before both courts. Article Three. With the knowledge and consent of the Sovereign of Cloudpeak, to whom both parties are sworn, and whom neither party intends to love one grain the less.” *She folds it.* “There are nine further articles. They concern tea.” *Xuan Ji has not looked away from the sapling.* “She read it to me first, young man, in this mud. I told her you’d laugh.” *Hua Qing, crisply:* “I told her you would not dare.” *They both look at you. Neither of them is entirely sure.*`,
      `*You ask why the paper.* *The Empress answers at once, as if she had drafted that too.* “Because I was kind to a good man for four hundred years and never once told him the truth, and he forgave me for it on his last morning.” *Her voice does not change. Her hands do.* “I will not begin anything with a secret again. Least of all with you in the middle of it.” *Xuan Ji gets up at last, knees muddy, brushing the earth from her palms.* “And I poured for everyone for two hundred years. Petitioners, elders, orphans. You.” *A glance at the Empress.* “Then last month she came down my steps with a kettle and poured for me. Spilled half of it on my table. Lü told me afterwards she’d practised for a week and scalded him twice.” *A small, helpless laugh.* “Song Heng spilled too. I married him for it.”`,
      `*Then the laugh goes, and the Matron folds her hands before her, as she does before petitioners she has not yet decided about; only this time it is herself.* “Mm. I’ll say the foolish part, since she won’t.” *She does not look at the Empress.* “I’m two hundred and thirty. I had one husband I loved and a valley to raise, and then you came up my steps with receipts for water, and that was already more than a woman’s share.” *Her voice stays unhurried. Her fingers do not.* “And now I want this as well. The aunties in the Sanctuary have a word for women like that.” *Hua Qing, without turning her head:* “So has the Upper Heavens. In law it is ‘sovereign’.” *Xuan Ji stares at her.* *The Empress studies the mulberry, very straight, and goes slowly pink to the ears.*`,
    ],
    ask: `“So we’re asking you, young man, the two of us, in front of a drowned tree: may a widow and an Empress court each other under your roof, and both still be yours?”`,
    answers: [
      {
        label: "“Yes. In the open. I’ll countersign.”",
        tone: "righteous",
        reply: `*Hua Qing has a brush out of her sleeve before you have finished; she has had it there all morning.* “Below Article Three.” *You sign on her knee, in the mud.* *She reads your name as if it were the first line of a new law.* “Witnessed.” *Then, to the Matron, with tremendous formality:* “Xuan Ji, the treaty stands. I shall begin courting you at once. I have no idea how it is done.” *Xuan Ji laughs into her sleeve.* “Mm. Neither have I, Majesty. The last time, he lost his way in his own grove and brought me a frog.” *She takes the Empress’s inky hand in her muddy one, and keeps it.* “We’ll muddle through. He’ll pour.”`,
        warms: "huaqing",
      },
      {
        label: "“Pour for her first. I’ll watch.”",
        tone: "demon",
        reply: `*Hua Qing’s eyes narrow.* “That is extortion.” *You agree that it is.* *The Empress of the Upper Heavens looks at you for a long, dangerous moment. Then she kneels on the gardeners’ mat by the brazier where the dawn kettle sings, binds back her sleeves, and pours.* *It goes everywhere: the mat, her hem, a little in the cup.* *Xuan Ji watches with both hands pressed over her mouth, shoulders shaking. Then she kneels beside her and lays her hand over the Empress’s on the handle, and tilts it, slow.* “Mm. Like that. Don’t fight the pot.” *Hua Qing does not take her hand away.* “You are both,” *she says, very dry,* “entirely impossible.” *The second cup goes in clean.*`,
        warms: "xuanji",
      },
      {
        label: "“Why ask me? Ask each other.”",
        tone: "neutral",
        reply: `*They both open their mouths to explain, and stop.* *The terrace goes very quiet. A gardener behind the herb beds forgets to pretend to weed.* *It is the Empress who turns first, because in three thousand years she has never let anyone else walk first into a difficult room.* “Matron Xuan Ji.” *A breath.* “Xuan Ji. May I court you?” *Xuan Ji looks at her for as long as it takes, the way she looks at a spring to see whether it runs sweet.* “Mm. You may, Hua Qing.” *It is the first time either has said the other’s name without a title, and they both hear it.* *Then, together, they turn to look at you, as if to check whether it counted.* *It did.*`,
      },
    ],
    close: `*The sun comes up over Cloudpeak on a drowned mulberry, an Empress with a muddy hem and a Matron with ink on her fingers, and three cups on the gardeners’ mat: one spilled, one full, one yours.* *By noon the whole sect knows. By evening the Sanctuary’s aunties have sent up a basket of peaches, and the Upper Heavens a formal objection from Grand Chancellor Lü.* *The Empress files it with the others, and goes back to watering the tree.*`,
  },

  /* ============================================================ Xuan Ji & Hua Qing · the kiss */
  {
    id: "kiss_xuanji_huaqing",
    kind: "couple",
    members: ["xuanji", "huaqing"],
    title: "Moved Three Times",
    place: "The Cloud Hall of the Citadel",
    pages: [
      `*At dusk the Empress of the Upper Heavens dismisses her court: ministers in jade, the Phoenix Guard in gold, Grand Chancellor Lü last of all, who bows at the great doors and plainly wishes to ask why.* *She does not tell him.* *When the doors have shut, Matron Xuan Ji comes out from behind the dragon pillars in green silk and gold, a teapot in one hand, and climbs the dais to the Cloud Throne as if it were the step of her own kitchen.* *You sit in the plain chair the Empress had made at her own level.* “Three thousand years I have sat this throne,” *Hua Qing says,* “and every word spoken in this hall has been written down by somebody.” *She holds out her hand, and the Matron takes it.* “Tonight nothing is.” *Xuan Ji pours for the Empress first, then for you, and does not spill a drop.*`,
      `*By the second bell violet smoke drifts between the dragon pillars, and a chaise of white jade, carried down from the Empress’s chambers over eleven objections, stands at the foot of the dais.* *Hua Qing has set aside her crown; only the plain jade pin holds her hair. Xuan Ji has hung her lotus crown on a carved dragon’s claw, as she would on the peg by her own door, and tucked her feet up.* *You sit between them, and they lean on you from either side like a wall they have agreed upon.* “The Script made us both widows,” *Hua Qing says,* “to make us lonely enough for its heroes.”`,
      `“It never thought to check,” *Xuan Ji murmurs,* “who else we might be lonely for.” *Hua Qing draws a paper from her sleeve, of course, and unfolds it.* “I have drafted a vow. It is short, by the standards of the Upper Heavens. Article One…” *Xuan Ji leans across you, unhurried as spring water, and kisses the Empress on the cheek in the middle of the sentence.* *Hua Qing laughs.* *Not the dry breath you know: a real laugh, startled out of her, loud enough to ring off the jade and set the smoke turning between the pillars, the laugh of a girl on a mulberry hillside before anyone put a crown on her.* *She claps a hand over her mouth. It does not help. Xuan Ji kisses her cheek again, slower, eyes closed, her fingers along the Empress’s jaw.* “Mm,” *she says against her skin.* “There she is.”`,
      `*The paper slides off the chaise. Nobody picks it up.* *When the Empress can speak again her eyes are wet, and she does not trouble to hide them.* “That was a constitutional outrage.” *She takes Xuan Ji’s hand, then yours, and lays both on her knee, one over the other, as she would lay two seals on a treaty.* “In the Upper Heavens a treaty is sealed twice: once in public, once in private.” *She regards the three hands.* “This one, I find, requires three.” *Xuan Ji turns your face to hers and kisses you, slow and warm, tasting of mulberry; then the Empress does, thoroughly, as if inspecting the work.* *Then she is quiet a moment, and the dryness thins.* “Wen Jue. Song Heng. Each of us lost a man to one stroke of a pen.” *She does not let go of either hand.* “So I must ask.”`,
    ],
    ask: `“You are the one man who can read the Script, villain. Is there anything left in it that can take this from us?”`,
    answers: [
      {
        label: "“Nothing. I stand where it aims.”",
        tone: "righteous",
        reply: `*Hua Qing searches your face for the clause that undoes it, and finds none.* “Where it aims.” *Xuan Ji’s fingers tighten on yours.* “Mm. He says it as though it were nothing.” *You tell them it has aimed at the people round you all this era, and each time you have stood in the way, and you will go on standing there, in front of two widows on a jade chaise, until the pen runs dry.* *The Empress closes her eyes.* “Wen Jue stood in front of nothing. He never knew what was coming.” *Very low:* “You know exactly what is coming, and stand there anyway.” *She lays her head on your shoulder, and Xuan Ji lays hers on the Empress’s.* “Very well. Ratified.”`,
        warms: "huaqing",
      },
      {
        label: "“Let it try. I’d enjoy that.”",
        tone: "demon",
        reply: `*Xuan Ji’s eyebrows rise, very slowly.* “Enjoy it.” *She looks at you as she once looked at you over a jar of bitter root.* “Mm. Young man, you say that the way I used to think about the Alliance’s pill gardens.” *You tell her you mean it more kindly, and far more thoroughly.* *The Empress laughs again, shorter this time, appalled at herself.* “Two widows and a villain.” *She turns the thought like a gold clasp.* “The Script took a husband from each of us because it thought we would never fight it.” *Her eyes go hard and bright.* “It did not know what it was making.” *Xuan Ji lifts the Empress’s knuckles to her lips.* “Mm. It does now.”`,
        warms: "xuanji",
      },
      {
        label: "“Only Lü, if he catches us.”",
        tone: "neutral",
        reply: `*For one heartbeat the Empress is outraged. Then the laugh comes back, helplessly, and she hides it in Xuan Ji’s shoulder.* “Lü.” *Xuan Ji, very gravely:* “He’ll write it down.” “He will object in writing,” *says Hua Qing into green silk,* “and I shall file it with all the others, and frame this one.” *She lifts her head, eyes still wet, smiling the slow, devastating smile.* “You did not answer the question.” *You say that you did: the only thing that has ever come between the three of you is paperwork.* *She considers it.* “Then I shall draft very carefully.” *Xuan Ji lifts the pot, and the cup goes in clean.*`,
      },
    ],
    close: `*The braziers burn down. The vow lies where it fell, and violet smoke settles over it like a seal.* *What follows on the jade chaise is unhurried, because one of them has never hurried anything worth doing and the other wrote into law that the throne shall not be hurried; the knots of a mulberry under-robe come undone one by one, and the clouds that never obeyed her drift low across the hall and hide the rest.* *At the morning audience the Empress rises from the Cloud Throne and holds out her hand, and the Matron comes up the dais to take it before the whole court.* “Chancellor Lü,” *says the Empress.* “In three thousand years, how many times has the Empress been moved?” *Lü looks at the Matron’s hand in hers, then at you, and briefly closes his eyes.* “Three times, Majesty.” “Write it down. Heaven may have the details: not one of them by a boy.”`,
  },

  /* ============================================================ Xing Lan & Chi Yue · the spark */
  {
    id: "couple_xinglan_chiyue_1",
    kind: "couple",
    members: ["xinglan", "chiyue"],
    title: "The Four Hundred and Twelfth Step",
    place: "The Last Stair, Starfall Court",
    pages: [
      `*No one at the Starfall Court has ever seen the Matriarch of the Crimson Eclipse, because for thirty thousand years the Court read Heaven’s mandate aloud, and she was what Heaven’s mandate was against.* *This morning she comes down through the tear on a rubble-island, steps off it at the foot of the Last Stair in scarlet silk, and begins to climb. On foot. As the heroes did.* *You climb beside her, because she asked you to, in her fashion: she sent a goblet to fetch you.* *Pilgrims scatter. At the halfway stall the hawthorn seller drops his tray, and the Matriarch buys the lot and carries it up in her sleeve.* “Every hero who climbed this stair had a speech, boy.” *She bites a hawthorn.* “And the girl at the top said it first, word for word. I’ve heard. I want to watch her try.”`,
      `*Xing Lan is waiting at the top, as she waited for ninety-six heroes, in white and silver, hands folded, her face cool as frost on glass.* *Chi Yue climbs as far as the four hundred and twelfth step, the one worn almost through by men turning back, and sits down on it.* *She says nothing. She eats a hawthorn. She admires the view.* *At the top of the stair Heaven’s Daughter opens her mouth to recite the Matriarch’s speech a breath before she makes it, and finds she has none.* *There is no draft. In five hundred years of every page Heaven ever wrote, there was never once a page in which the witch climbed the Daughter’s stair.* *An hour passes. Star-maidens crowd the rail. The Saintess’s hands come unfolded.* “She’s doing it on purpose,” *Xing Lan tells nobody.* *Then she starts to come down.*`,
      `*Five hundred and eighty-seven steps, before the whole Court. She sits on the four hundred and twelfth beside the Matriarch, a hand’s width apart, very straight, and holds out her palm.* *Chi Yue puts a hawthorn in it.* “Lopsided,” *Xing Lan says, by way of greeting.* “Insolent,” *says Chi Yue, by way of reply.* *They argue about mountains for some time, with visible pleasure.* *Then Chi Yue leans back on her elbows and asks, lightly, the way she tells apocalypses as anecdotes:* “You’ve read it, girl. How do I die?” *Xing Lan answers like a footnote.* “The last page of every era. The final hero climbs your stair. Line forty, the witch falls.” *A pause.* “Line forty-three, Heaven’s Daughter is given to him in marriage. Your death and my wedding were always on the same page.”`,
      `*Chi Yue stops, a hawthorn halfway to her mouth.* “Three lines apart.” “Three lines.” *Xing Lan turns the sweet in her fingers.* “I never read them. Not once in five hundred years. I read to line thirty-nine, where you stand at the top of your stair laughing at him, and I shut the book.” *Her voice stays crisp. Her ears do not.* “I told myself it was boredom. The ending was badly written.” *She looks at the view, not at the Matriarch.* “It was the only line in the whole Script where anyone laughs at Heaven. I preferred you on the stair.” *The oldest woman alive lets the hawthorn go sticky in her fingers, and you see it before either of them does: the way Chi Yue is looking at Heaven’s Daughter, as she looks at the jar in her vault labelled ‘Do not’.*`,
    ],
    ask: `“Five hundred years she shut the book before I could fall, boy. Is that a scholar’s squeamishness, or something I ought to be careful of?”`,
    answers: [
      {
        label: "“She was keeping you alive.”",
        tone: "righteous",
        reply: `*Xing Lan makes a small, impatient sound, the one she keeps for obvious answers.* “It wasn’t keeping anything. It was a book. Shutting it changed nothing.” *Chi Yue looks at her sidelong.* “It changed something, girl. In thirty thousand years nobody ever stopped before the end of my story. Not my exiles. Not me.” *She turns the hawthorn in her crimson nails.* “Every one of them read on to see how it came out.” *She sets the hawthorn down untasted; then, rough at the edges:* “You stopped where I was laughing.” *Xing Lan does not answer. She takes another hawthorn from the Matriarch’s sleeve without asking, which nobody does, and Chi Yue lets her.*`,
        warms: "xinglan",
      },
      {
        label: "“Something. I’d be very careful.”",
        tone: "demon",
        reply: `*Chi Yue’s smile comes slow and crimson.* “Careful.” *She looks the Saintess over, from the silver crescents to the hands that have stopped being folded.* “Boy, I tore the sky. I’ve outlived three Monarchs and a dragon. I am not careful.” *Xing Lan, coolly, to the view:* “That’s a draft, Matriarch. I can see the revisions from here.” *Chi Yue barks a laugh so loud the star-maidens at the rail duck.* “Listen to her.” *She points a hawthorn at you.* “You warned me. I want it noted. When this goes wrong, I want it written down that you warned me.” *Xing Lan:* “I’ll keep the record.” *She is already writing it on the hem of her sleeve.*`,
        warms: "chiyue",
      },
      {
        label: "“Ask her which line she reread.”",
        tone: "neutral",
        reply: `*Xing Lan’s ears go scarlet. She does not look round.* “That’s unfair.” *Chi Yue’s head turns, slowly.* “Which line, girl?” *Below them a pilgrim turns back on the stair, and then another.* “Thirty-nine,” *says Heaven’s Daughter at last, precisely.* “‘And the witch at the top of the stair threw back her head and laughed, and the hero’s sword arm shook.’” *She recites it the way she recites forecasts.* “Most nights, for a century. It was the only line in the archive that frightened a hero.” *Chi Yue says nothing. Then she reaches over, takes the Saintess’s ink-stained hand, turns it palm up, and lays the last hawthorn in it, as carefully as a ring.*`,
      },
    ],
    close: `*They sit there until the meteors begin, the Matriarch of the Eclipse and Heaven’s Daughter, arguing about mountains in low voices while the whole Court pretends not to watch.* *When at last Chi Yue steps back onto her rubble-island she does not say goodbye. She says, “Same step, next month,” and Xing Lan says, “Bring more hawthorn.”* *In the morning the star-maidens cut a new mark into the four hundred and twelfth step: the first in five hundred years for someone who sat down.*`,
  },

  /* ============================================================ Xing Lan & Chi Yue · the courting */
  {
    id: "couple_xinglan_chiyue_2",
    kind: "couple",
    members: ["xinglan", "chiyue"],
    title: "Short Light",
    place: "The Flame Lily Cairn",
    pages: [
      `*For a month the Matriarch has sent no mountains, and the star-maidens are worried. Instead a goblet comes down through the tear each evening carrying one stick of candied hawthorn, and goes back up carrying one line in the Saintess’s small, star-shaped hand. Nobody has been allowed to read the lines.* *Tonight a goblet finds you, and leads you up the sky the way one led you home ten thousand years ago, when you got lost leaving.* *It brings you to the Flame Lily Cairn.* *Chi Yue kneels in the red earth in scarlet silk, digging with a silver hairpin. Xing Lan kneels beside her with a basket of bulbs.* “Upside down,” *the Saintess is saying.* “Again.” *The Matriarch turns the bulb over, scowling, and plants it.* *The cairn is the one place in her domain the Matriarch does not bring guests. Xing Lan looks up at you as if reporting a comet.* “She brought me.”`,
      `*They stand, earth to the wrist, and look at each other, and then at you.* “We’ve come to a finding,” *Xing Lan says crisply.* “She means,” *says Chi Yue,* “that she’s cleverer than me, you’re more stubborn than both of us, and I need a witness.” *Xing Lan ignores this.* “Twice now. Once on the rim at the eclipse. Once on the four hundred and twelfth step.” *She counts on cold fingers, very precise, very pink.* “Each time we came within a hair’s breadth. Each time the Matriarch stopped.” “I didn’t stop.” “You stood up and talked about wine.” “That’s not stopping, girl. That’s strategy.” *Xing Lan turns to you with the face of a scholar presenting a corrupted source.* “You see the difficulty.” *Chi Yue looks at the cairn and not at either of you, and the woman who tells apocalypses as anecdotes has, for once, no next line ready.*`,
      `*Then she says it, flat, to the grey stones.* “Her hair has grown a finger’s width, boy. Rou measured it on the bedpost.” *She does not soften it; she would not know how.* “She chose to grow old. Good. I’d have chosen it for her.” *One crimson nail taps the cairn.* “A jade carver with beautiful hands. A dragon, very ambitious, very sweet. And the one this is for, whose funeral I was too proud to go down to.” *The void wind lies down round the lilies.* “I’ve outlived everyone I ever let into my room. I don’t start what I’ll have to build one of these for.” *Nobody pities her. Xing Lan, who knows the law, does not even look sorry. She looks interested, which is worse.* “That,” *says Heaven’s Daughter,* “is arithmetic. I’m better at arithmetic than you.”`,
      `*She tips her face up to the tear, where the stars of her own Court show faint through the red.* “Half the stars I’ve catalogued went out before Heaven wrote its first page, Matriarch. Their light is still arriving. It will go on arriving after we’re both gone.” *Her voice stays crisp. Her hand, earth-stained, finds the edge of Chi Yue’s sleeve.* “Nobody calls an astrologer a fool for looking at one. I’ll be very short light. Look anyway.” *Chi Yue does not move. Her jaw works, once.* *Xing Lan keeps hold of the sleeve and turns, unexpectedly, to you, because she has read every ending in the archive except this one, and she will not guess at it.* “You’re the only one of us who has died and been remembered,” *she says.* “You’ve been on both ends of it.”`,
    ],
    ask: `“Tell her, {name}, since she won’t hear it from me: is a short thing worth starting with someone who keeps everything?”`,
    answers: [
      {
        label: "“Yes. And she won’t keep it alone.”",
        tone: "righteous",
        reply: `*Chi Yue’s eyes flick to you, crimson and dangerous.* “Alone.” *You tell her: when the girl’s light goes, a whole court will remember it with her. Ten thrones. A Gorge, a valley, a Sanctuary full of aunties. You.* “I’ve had courts,” *she says.* *Not like this one, you tell her.* *The Matriarch looks at the cairn until the wind drops. Then at the earth-stained hand on her sleeve.* “The dragon,” *she says, rough at the edges,* “I had nobody to tell about. That was the worst of it.” *She covers Xing Lan’s hand with her own, rings and all.* “Fine. I’ll have a great many witnesses. I’ll bore every one of them about you.”`,
        warms: "xinglan",
      },
      {
        label: "“Start it to spite the arithmetic.”",
        tone: "demon",
        reply: `*A slow crimson light comes up in Chi Yue’s eyes.* “Spite.” *You remind her that she climbed a sky the arithmetic swore would never tear, and it tore.* *Xing Lan, very coolly:* “It’s a sound method. I’ve used it on Heaven for five hundred years.” *The Matriarch laughs, short and harsh, and the harshness goes out of it halfway.* “The boy is telling me to be stubborn. Me.” *She looks at the Saintess as if she were a cliff with a goat on it.* “Very well, girl. I’ll start it out of pure contrariness, like General, and I’ll last out of spite.” *Xing Lan:* “Who is General?” *Chi Yue grins.* “Later. That one’s for the room with walls.”`,
        warms: "chiyue",
      },
      {
        label: "“The cairn already answered that.”",
        tone: "neutral",
        reply: `*The Matriarch’s breath stops, and the void wind drops with it.* *You say nothing more. You don’t need to. A woman too proud to go down to a funeral built a cairn at the top of the road instead, so there would be somewhere to arrive.* *Xing Lan looks from the grey stones to Chi Yue and back, and you watch her read it a breath before the Matriarch says it.* “I didn’t go to her,” *Chi Yue says.* “I thought I had time to be proud in.” *It is not pity in anyone’s face. It is arithmetic, done honestly at last.* *She takes the Saintess’s earth-stained hand.* “I’m not making that mistake twice, girl. Not with anyone who has a road.”`,
      },
    ],
    close: `*They plant the last lilies together, right way up, the Matriarch digging and the Saintess correcting, and neither kisses the other: not yet, not with the cairn watching.* *But when the goblet comes to carry Xing Lan home, Chi Yue sends it away empty and walks her down the sky herself, on foot, the long way.* *That evening a goblet comes down to the Starfall Court with no hawthorn in it, only a line in a wild, ancient hand. Xing Lan lets you read it: ‘Looked anyway.’*`,
  },

  /* ============================================================ Xing Lan & Chi Yue · the kiss */
  {
    id: "kiss_xinglan_chiyue",
    kind: "couple",
    members: ["xinglan", "chiyue"],
    title: "The Daughter Climbs",
    place: "The Matriarch’s Stair",
    pages: [
      `*At the far end of the Matriarch’s chamber a stair of nine stone steps, carpeted in red, climbs to a round window and a little balcony. For thirty thousand years she climbed it alone every night, to wait at the top for Heaven’s final hero, because that was her page.* *Tonight Heaven’s Daughter has asked to see the top.* *Chi Yue stands at the foot in a robe of red gauze over black and crimson lace, gold at her throat, and does not stop her. You stand beside her, because she asked you to.* “Witness it, boy. A thing done in front of you can’t be revised.” *Xing Lan has brought a page, copied out from memory in her small, star-shaped hand: the last page of every era’s Script. The stair, the hero, the witch, the wedding.* *She sets her foot on the first step, and begins to read aloud.*`,
      `“‘The final hero comes to the top of the world,’” *she reads, crisp as a forecast, and climbs.* “‘The witch awaits him on her stair.’” *Chi Yue’s hand finds your arm and holds on.* “‘He climbs.’” *Xing Lan climbs.* “Line thirty-nine. ‘And the witch threw back her head and laughed.’” *She stops on the ninth step, beneath the round window, the eclipse behind her, and does not read line forty.* *Instead she takes a brush from her sleeve, rests the page against the stone post where the little censer smokes, and writes something in the margin. You cannot see what.* *Then she turns and looks down at the Matriarch of the Crimson Eclipse, standing at the foot of her own stair like a guest.* “It’s blank from here,” *she calls.* “I didn’t foresee the rest. Come up, both of you.”`,
      `*Chi Yue climbs her stair for the first time with someone waiting at the top. You come behind her.* *On the little balcony the night opens both ways: on one side the eclipse, burning like a coal in a ring; on the other, through the thinnest place in the wound, the stars of the Starfall Court, very far and very clear.* *Xing Lan holds out the page. In the margin beside the witch’s laughter, in her own hand: ‘And the Daughter climbed instead.’* *The Matriarch reads it once. Her red robe has slipped from one shoulder on the climb; Xing Lan reaches out, precise, to set it right, and stops with her fingers on warm skin, and does not set it right.* “I’ll remember your hands, girl,” *Chi Yue says, very low.* “I want that understood. These, I’ll remember.” “Then,” *says Xing Lan,* “I had better give them something to do.” *She kisses her.*`,
      `*It is not written anywhere. You watch Heaven’s Daughter discover that halfway through: a small, startled breath, then her ink-stained fingers closing in the red gauze, and the robe slipping the rest of the way to the Matriarch’s elbow, and neither of them minding.* *When they part, Chi Yue laughs under her breath, low, as if it were a secret she has decided to keep, and Xing Lan is pink to the ears and perfectly composed.* “Unforeseen,” *she reports.* “Entirely.” *Then they turn to you at once, as if they had agreed it on the stair, and draw you in between the eclipse and the stars: the Matriarch’s ringed hand at the back of your neck, the Saintess’s cold fingers laced through yours.* “The witch, the prize and the villain,” *Chi Yue murmurs against your temple.* “Heaven’s whole last page on one balcony, and nobody falling.”`,
    ],
    ask: `“I need an entry for the catalogue, {name}, and ‘witch’ and ‘prize’ won’t do. What are we, now that nobody wrote us?”`,
    answers: [
      {
        label: "“Family. Mine, and each other’s.”",
        tone: "righteous",
        reply: `*Xing Lan repeats it under her breath, testing it like a reading.* “Family.” *Chi Yue makes a sound that is not quite a scoff.* “I had one of those. I mislaid most of it.” *She looks at the Saintess, at you, at the stars of a Court she spent thirty thousand years hating.* “This one I’ll keep a closer eye on.” *Xing Lan writes it on the back of the page, small and neat. Then, after a scrupulous pause, she adds a second word beside it, and covers it with her hand.* *Chi Yue tries to read it upside down. Xing Lan does not let her.* “Later,” *she says.* “That one isn’t published.”`,
        warms: "xinglan",
      },
      {
        label: "“Heaven’s worst page. Let’s prove it.”",
        tone: "demon",
        reply: `*Chi Yue’s grin widens until it is mostly teeth.* “Its worst page.” *She leans on the rail and looks up through the tear at the faint lamp very far above.* “Hear that, old man? Your last page, and every one of us still standing.” *Xing Lan, crisply:* “He never looks up.” “He’ll look up for this.” *The Matriarch takes the Saintess’s chin in her fingers and kisses her again, slow and deliberate, facing the sky, like a woman making a rude gesture at a very great distance.* *Xing Lan permits it for some time.* “Noted,” *she says afterwards, a little breathless.* “For the record.”`,
        warms: "chiyue",
      },
      {
        label: "“Leave the entry blank.”",
        tone: "neutral",
        reply: `*Xing Lan gives you the small, impatient frown she keeps for apprentices; then the frown goes, and something much younger comes into her face.* “Blank.” *She looks down at the page in her hand, at the white space beneath ‘And the Daughter climbed instead.’* “Every entry I ever made was a reading of something already written.” *Chi Yue takes the page from her, folds it once, and tucks it inside the Saintess’s robe, over her heart.* “Then don’t read it, girl. Live in it a while.” *Xing Lan lays her hand over the folded page.* “Unpublished,” *she agrees.* “And continuing.”`,
      },
    ],
    close: `*They do not come down the stair until the eclipse is half over. The eclipse holds; the stars of the Court wheel through the tear; the red gauze slides to the stone and is left there beside the page.* *When at last the three of you go down, the Matriarch does not look back at the top of her stair, and the Saintess does not read ahead, and the curtain of the chamber falls shut behind you.* *Toward morning the censer on the ninth step burns out, with nobody waiting beside it.*`,
  },
];
