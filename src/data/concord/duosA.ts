// The Concord's first summits, part A (see ./types.ts): two realm maidens, both sworn to you, sitting together for the
// first time as friends rather than the rivals the Script wrote them. Canon kept from realmHalls/, realmNights/,
// unwritten/ and the companions' talks: the jars on the windowsills (Yun Xi, Chi Lian), the mulberry hillside and the
// royal “We” (Hua Qing, Feng Zhi), the cage, the cup and the Frost Heart (Ye Mo, Leng Shuang), Song Heng’s one line
// (Xuan Ji, Xing Lan), the phoenix in the ashes and the scar from the climb (Feng Ling, Chi Yue).

import type { ConcordSceneDef } from "./types";

export const DUOS_A: ConcordSceneDef[] = [
  /* ---------------------------------------------------------------- Yun Xi and Chi Lian: mist and steam */
  {
    id: "duo_yunxi_chilian",
    kind: "duo",
    members: ["yunxi", "chilian"],
    title: "Two Jars, Unopened",
    place: "The Guardian’s Misted Balcony",
    pages: [
      `*Late autumn on the hundred and eight terraces, and the mist has been in a temper since noon. It knows who is coming. It has known for a century what she smells like.* *Chi Lian comes up the last stair on your arm in red silk and a crown of flame-lotus petals, steam curling off her shoulders wherever the mist touches them. Under her other arm, carried like a cat she does not much like, is a small crystal jar of white mist with its seal unbroken.* *Yun Xi waits on the balcony among the blue lanterns in guardian’s white, the silver diadem at her brow, as straight as a lantern pole.* “Demoness.” “Fairy.” *Neither bows first; they bow at precisely the same moment, which is worse.* *On the windowsill behind Yun Xi stands a jar of rose-coloured steam, its seal unbroken too, turned to face the valley.*`,
      `*You pour, because someone must, and the tea is the only thing on the balcony that is not at war.* *For an hour they are exquisite: the ridge, the harvests, a sect master each of them once frightened out of a fortune. Not one rude word.* *Then Chi Lian settles on the rail and leans close, her flame-petals almost brushing the diadem, steam curling into the mist between them.* “A century ago I called you a glacier with good posture. I hear you’ve been composing a reply.” *Yun Xi does not move.* “Sixty years. It is finished.” “Then say it, Fairy. I came all this way.” *Yun Xi half turns, so that the lantern light finds one side of her face, and says it as she says the valley’s laws.* “Posture is easily learned, Demoness. One need only watch a woman who has not stood up in three hundred years, and wonder what she thinks will happen if she does.”`,
      `*The steam stops. All of it, at once, the way a breath stops.* *For a moment Chi Lian looks less like the Demoness of the Gorge than a girl of fifteen beside a cooling cup.* “That,” *she says at last,* “is the rudest thing anyone has ever said to me. It took you sixty years because it’s true.” *She leans closer still, and her voice drops so low that only the two of you hear it.* “Here’s mine, then. It only took a hundred. Everyone says you drew that line at the valley mouth to keep the world out. I’ve watched you from the far side of it for a century, Fairy, and nobody builds a wall that high against visitors.” *Yun Xi’s hand tightens on the rail.* “You drew it to keep yourself in.” *The mist goes very quiet about their ankles. Neither of them looks away.*`,
    ],
    ask: `“A century of keeping each other’s jars shut on our windowsills, boy, and now we both know why. So you decide for us: do we open them tonight, or leave them sealed?”`,
    answers: [
      {
        label: "Open them together, on three",
        tone: "righteous",
        warms: "yunxi",
        reply: `*Yun Xi fetches the jar of steam from her sill; Chi Lian sets the jar of mist on the rail beside it.* *On three they break the seals.* *Rose steam rises to meet white mist above the lanterns, and where they touch, the cold draws a word out of the steam that has waited a hundred years to be read: welcome.* *Yun Xi stares at it.* “You wrote that. When I was new.” “I was told the new guardian was twenty and frightened,” *Chi Lian says, not looking at her.* “I didn’t think you’d leave it shut this long.” *Yun Xi’s mist, freed at last, curls once round the Demoness’s wrist like a hand, and stays there.*`,
      },
      {
        label: "Smash both jars on the rail",
        tone: "demon",
        warms: "chilian",
        reply: `*You take a jar in each hand and bring them together over the rail.* *The crystal shatters; a century of steam and a century of mist burst out at once, and the balcony vanishes in white.* *You cannot see either of them. You can hear them perfectly.* “Barbarian,” *says Yun Xi, somewhere to your left, delighted.* “Oh, I like him,” *says Chi Lian, somewhere to your right.* “Fairy, where are you? I’ve lost the rail.” “Here.” *A pause, and then, from both directions at once, laughter: a terrace girl’s and a demoness’s, finding each other in the fog.* *When it clears they are sitting shoulder to shoulder on the floor, and neither will say how they got there.*`,
      },
      {
        label: "Ask what each one put inside",
        tone: "neutral",
        reply: `*Chi Lian answers first, which surprises everyone.* “Mine’s from my mother’s pool. I’d kept it sealed since I was fifteen; it was the last steam in the Gorge that still smelled of her.” *She shrugs one bare shoulder.* “I sent it to a stranger so I’d stop looking at it.” *Yun Xi watches the mist curl round her ankles before she answers.* “Mine is mist from the valley mouth, the night I drew the line.” *Very softly:* “I sent it away so that some part of me would have crossed it.” *They look at each other properly, perhaps for the first time in a century.* “Leave them shut,” *says Chi Lian.* “Shall we trade them back?” “No. Mine stays with you, Fairy. Look after her.”`,
      },
    ],
    close: `*The lanterns burn down one by one. Past midnight Chi Lian declares the valley too cold for civilised people and takes half your fur; Yun Xi observes that civilised people do not visit, and takes the other half.* *At dawn the mist and the steam lie on the terraces together like two cats on one stove.* *The next letter from the Gorge arrives before its writer is home. For the first time in a century, it holds a rude word. Yun Xi has it framed.*`,
  },

  /* ---------------------------------------------------------------- Feng Zhi and Hua Qing: two royal “We”s */
  {
    id: "duo_fengzhi_huaqing",
    kind: "duo",
    members: ["fengzhi", "huaqing"],
    title: "The First to Say I",
    place: "The Cloud-Garden at Sunset",
    pages: [
      `*Sunset over the Upper Citadel: the palace roofs gone gold to the horizon, the sea of cloud beneath them rose and amber, the first lanterns lit along the cloud-garden wall among the mulberries.* *Empress Hua Qing has had a golden couch carried out beneath them and a pot of green tea set steaming on a low table, and she reclines on it as though three thousand years were a light shawl.* *Princess Feng Zhi sits beside her, very straight, in green and gold with jade pins in her hair, her hands folded on her knee the way she folds them when she would rather be holding a seal.* *You have been given the cushion at their feet, which the Empress assures you is an honour.* “We have read your harbour decrees, Princess,” *says Hua Qing.* “We have read all of Your Majesty’s,” *says Feng Zhi.* “Every one.”`,
      `*Hua Qing raises one eyebrow by perhaps a hair.* “All three thousand years of them?” “Nineteen hundred and four on trade alone, Majesty.” *Feng Zhi’s ears are faintly pink. She does not stop.* “On one subject you have never once been severe. Every tariff on silk you ever set exempts the small mulberry houses on the hillsides. Every one, for three thousand years, and never a word of explanation.” *The cup in Hua Qing’s hand stops halfway to her mouth.* “We used to wonder,” *Feng Zhi says, more quietly,* “whose hillside it was.” *The Empress of the Upper Heavens looks at the mulberries along the wall, gold in the last of the sun, while the tea cools in her hand.* “Mine,” *she says.* “House Hua. Silkworms, mulberries, one good hillside.” *She sets the cup down.* “I gave my house nothing. I gave every house like it a clause. It takes nineteen hundred decrees to notice, and you are the only one who read them.”`,
      `*Then she turns on the couch to face the Princess, and the dry smile comes.* “Since we are reading each other.” *She tilts her head.* “You say ‘We’ as I did at twenty. Not as an empress says it: as a girl says it who has had to be a whole court by herself.” *Feng Zhi goes still, the way a stone goes still between two fingers.* “That first year I could not speak above a whisper in my own hall,” *Hua Qing goes on, quite evenly.* “So I said ‘We’, and let the room believe there were more of me. I can hear a road in yours, Princess. A long one, with no one else on it.” *The lanterns sway along the wall. Feng Zhi does not answer at once.* “South,” *she says at last.* “From the capital. We were nineteen.” *She looks down at her folded hands.* “We have never once said that aloud.”`,
    ],
    ask: `“Two of us on one couch, villain, and both of us hiding behind the same word. Tell us which should be the first to set it down.”`,
    answers: [
      {
        label: "Both of you, on my count",
        tone: "righteous",
        warms: "fengzhi",
        reply: `*They look at each other like two queens at a parley, then at you.* *You count to three.* “I,” *says Hua Qing, as easily as setting down a cup.* *Feng Zhi’s mouth opens on the word and closes on nothing. She tries again, and it comes out very small.* “I.” *She looks horrified, then furious, then, slowly, something else.* “I have read nineteen hundred of your decrees,” *she tells the Empress in the first person, as if confessing a crime,* “and I liked the mulberry clauses best.” *Hua Qing laughs aloud, a sound the cloud-garden has not heard in a century, and refills the Princess’s cup with her own hand.*`,
      },
      {
        label: "“Neither. Rule me in the plural.”",
        tone: "demon",
        warms: "huaqing",
        reply: `“In the plural.” *Hua Qing turns it over like a clause she wishes she had drafted herself.* “Two sovereigns and one villain, and he asks to be governed by committee.” *Feng Zhi, despite herself, laughs.* “We would need a charter.” “We would need a seal,” *Hua Qing agrees.* “Two halves. One each.” *She glances down at you, very old and very wicked.* “And a clause, Princess, requiring him to attend every session and lose every vote.” *Feng Zhi is already reaching into her sleeve for a brush.* “We shall draft it tonight.” *They bend their heads together over a scrap of paper, and the sun goes down on two queens plotting a man’s government in perfect harmony.*`,
      },
      {
        label: "Ask whom they say “I” to",
        tone: "neutral",
        reply: `*Feng Zhi answers before she can stop herself.* “Ling. When the door is barred.” *Hua Qing considers longer.* “My mother. On the hillside, before the stair.” *A pause.* “And lately, villain, to you.” *Feng Zhi looks at you, then at the Empress, and something passes between them that needs no word at all: two women who have each said it to the same man in the dark, and know exactly what it cost.* “Then he has heard us both,” *Feng Zhi says slowly.* “And now we have heard each other,” *says Hua Qing.* “That makes it a court, Princess. A small one.” *She refills both cups.* “The best kind.”`,
      },
    ],
    close: `*The sun goes down behind the palace roofs, the lanterns become the only light, and the tea goes cold twice and is made again twice.* *Somewhere past the second pot the Empress sends for the mulberry clauses, all of them, and the two sovereigns read them aloud to each other by lantern-light, a clause each, like girls trading verses at a festival.* *At dawn Feng Zhi goes down the cloud stair with the first of them copied out in the Empress’s own hand. She tells Ling it is for the harbour archive. It goes under her pillow.*`,
  },

  /* ---------------------------------------------------------------- Leng Shuang and Ye Mo: what each one paid */
  {
    id: "duo_lengshuang_yemo",
    kind: "duo",
    members: ["lengshuang", "yemo"],
    title: "What We Paid",
    place: "The Frozen Citadel’s Guest Hall",
    pages: [
      `*The guest hall of the Frozen Citadel has not been warm in three hundred years, and the Empress of the Velvet Abyss has decided to take this personally.* *She has had her own crimson chaise carried up the north road by eight porters, violet candles set in every niche of ice, and plum velvet hung from the tall pointed arches until the hall looks like a jewel box someone has left out in the snow.* *Beyond the great window the aurora moves green and violet over the glacier.* *Queen Leng Shuang regards the chaise, the candles and the velvet in silence, in blue and silver, her ice crown on her brow.* *In Frostveil no one speaks until addressed. In the Abyss no one speaks first to the Empress.* *The silence lasts some time.* *At last Ye Mo turns to you.* “Villain. One of us will die of this. Say something.”`,
      `*You bid them sit. The Queen takes the crimson chaise, because it is nearest the fire; the Empress takes its arm, because it is nearest the Queen.* *Leng Shuang has taken off her gauntlets as a courtesy. She pours the wine herself and holds her cup far too hard.* *Ye Mo watches her hands, not her face.* *Then she leans over the Queen, close enough that the red orchids in her hair brush silver, and lays one gilded nail on the knuckles round that cup.* “You can’t feel this,” *she says softly.* “You hold a cup the way I hold honey: as if you must watch it to know it’s there.” *Leng Shuang does not move.* “I take a drop of death every night, so that nothing in my caverns can kill me,” *Ye Mo says.* “It took the sweetness. I couldn’t tell you what a plum tastes like.” *A small, terrible smile.* “What did yours take, little queen?”`,
      `*Leng Shuang is silent long enough that the candles lean.* “Our fingertips,” *she says at last.* “At twenty-two. In one night, by Our own hand, so that We could set a seal at dawn.” *She does not say which seal. Ye Mo, who has set a great many of her own, does not ask.* “Do not call Us little.” “I’ll call you what I like. I’m older than your dynasty.” *Then the Queen turns her head and looks up at the Empress leaning over her.* “Our uncles’ letters called Us ‘the girl’. ‘The girl will be ready.’” *Her voice does not change.* “We are told the old emperor’s girls came down in cages, with ribbons, and the price written on the end.” *Ye Mo goes perfectly still.* “Red ones,” *she says.* *The aurora moves over the glacier. Two women each meant to be given away look at one another, and find nothing in the other’s face that needs explaining.*`,
    ],
    ask: `“She cannot feel my hand, villain, and I could not taste hers if I kissed it. So you tell us what we are: two queens who each know exactly what the other paid.”`,
    answers: [
      {
        label: "Allies, who’ll win back the cost",
        tone: "righteous",
        warms: "lengshuang",
        reply: `“Win it back.” *Leng Shuang says it as she says the law, testing whether it will bear a decree.* “Our fingertips. Her plums.” *She looks at the Empress.* “It is not a small campaign.” “It is a ridiculous campaign,” *Ye Mo agrees, with relish.* “I accept. Terms?” *The Queen sets her cup on the table between them and lays two bare fingers on its rim, and the wine freezes clear to the bottom.* “In Frostveil a treaty is kept in ice,” *she says.* “It cannot be altered unless both parties stand at one fire to thaw it.” *Ye Mo, who has signed a hundred treaties and broken most of them before the wax was cool, regards the frozen cup. Then she lays her gilded palm flat on the ice beside the Queen’s fingers, and keeps it there until it burns.*`,
      },
      {
        label: "Rivals. First to feel wins.",
        tone: "demon",
        warms: "yemo",
        reply: `*Ye Mo’s smile goes slow and wicked.* “A race.” *She taps the arm of the chaise as if it were her ivory tablet.* “By spring, little queen. Whoever first feels the thing she lost: you a fingertip, I a plum.” “And the forfeit?” *Leng Shuang asks, as coldly as if she were setting a tariff.* “The loser comes to the winner’s court and speaks first. In front of everyone.” *For the first time that night something moves at the corner of the Queen’s mouth.* “Accepted. We shall need plums.” “I’ll send a cartload,” *says Ye Mo,* “and have every one tasted for poison first, so that you live long enough to lose.”`,
      },
      {
        label: "Ask who they’d have been, ungiven",
        tone: "neutral",
        reply: `*Ye Mo answers lightly, which is how you know it costs her.* “A fishwife’s girl on some southern river, selling eels and cheating at dice.” *She tilts her head at the Queen.* “And you?” *Leng Shuang looks at the window, where the aurora lays green across the ice.* “A skater,” *she says.* “Only that. My mother taught me on the oldest ring. Weight forward. Bend the knee.” *Ye Mo laughs, not unkindly.* “Eels and skating. The Script would have been so bored with us.” *The Queen considers this, and does a thing the Frozen Citadel has seldom seen: she laughs too, once, very quietly.* “Yes,” *she says.* “That was rather the point.”`,
      },
    ],
    close: `*The candles burn down in their niches, and the aurora thins to a green thread over the glacier.* *Some time before dawn the Empress falls asleep where she sits, her cheek against the Queen’s silver hair, and the Queen of Frostveil, who allows no one to touch her without leave, does not move for two hours.* *Once, when the Empress murmurs in her sleep, the Queen lifts one bare finger to her lips, to the candles, to the aurora, to you.* *Nobody speaks. In Frostveil that is nothing new. For once, the silence is kind.*`,
  },

  /* ---------------------------------------------------------------- Xuan Ji and Xing Lan: the line he read */
  {
    id: "duo_xuanji_xinglan",
    kind: "duo",
    members: ["xuanji", "xinglan"],
    title: "The Line He Read",
    place: "The Starfall Court’s Old Ink-Room",
    pages: [
      `*Beneath the observatory, under a dome painted with every star the Court ever charted, lies the room where for ten thousand years the astrologers ground starsteel into ink for the mandate charts.* *Matron Xuan Ji has been in the Starfall Court for one day and has already made its copper stills brew mint tea. The star-maidens call it sacrilege. The Matron calls it housekeeping.* *She lounges on a deep green couch beneath the dome with a bowl of spirit peaches at her elbow and one arm round Saintess Xing Lan, who came down to object and has somehow not left.* “Mm. Eat, child.” *She puts half a peach in Xing Lan’s hand.* “I’m two hundred and seventy years older than you,” *says Xing Lan, crisply.* “Mm. And you’ve never once had a proper breakfast.” *Xing Lan looks at you over the peach, outraged.* *She eats it.*`,
      `*Starlight falls through the dome in slow silver threads. Xuan Ji pours, and does not drink, which is how you know.* “You read all of it,” *she says.* “Every page. He told me he’d read one line, and he wouldn’t say which, because it would frighten me.” *Her arm stays round the Saintess, perfectly easy.* “I asked the young man. He guessed. I’d rather know.” *Xing Lan sets the peach stone down very precisely.* “I’ve known since the day we met that you would ask. I never tell anyone their line unasked; it’s the one rule I’ve kept for five hundred years.” *She looks up at the painted stars.* “I read the grey under my blanket, the way other girls read romances. And in his last year a line about the keeper of the springs began to glow in my copy every night, faintly, the way a page does when someone very far away is reading it over your shoulder.”`,
      `“‘The keeper of the springs gives her Heart to the Alliance, and dies quietly of old wounds, and the valley forgets her name.’” *Xing Lan says it as she reads forecasts, crisp and level.* “Every night for a year. Then one night the glow went out, and his own line had been struck through.” *Her hands are not level at all.* “I was in my tower. After the third person the Script corrected for helping me, I stopped helping anyone. I watched his line go out, and I turned the page.” *Xuan Ji turns her untouched cup a full circle on the table.* “Mm. So the old fool spent his last year rewriting my ending, and never once his own.” *Then she draws the Saintess closer, the way she gathers in orphans at the spring.* “And you’ve put him on your tally, child, haven’t you? With the others.” *Xing Lan says nothing.* “You were a girl in a locked tower. The ink was never yours.”`,
    ],
    ask: `“I swore I’d never read anyone their line, {name}, and I’ve just read her his. Was that a kindness, or did I just do to her what the Script does?”`,
    answers: [
      {
        label: "A kindness. She asked you.",
        tone: "righteous",
        warms: "xinglan",
        reply: `“She asked.” *Xing Lan repeats it as if checking a citation.* “The Script never asks. It only writes.” *Her shoulders come down a finger’s width under the Matron’s arm.* *Xuan Ji pats her knee.* “Mm. And I’ll tell you what it was to me, since he won’t embarrass you by saying it.” *She takes a fresh peach and halves it with her thumbnail.* “For years I’ve wondered whether my husband died mad. Now I know he died reading about me, every night, trying to change it.” *She puts half the peach in the Saintess’s hand and keeps the other.* “That isn’t a line, child. It’s a love letter. You’ve just delivered it.”`,
      },
      {
        label: "“Now read her the judges’ lines.”",
        tone: "demon",
        warms: "xuanji",
        reply: `*Xuan Ji’s cup goes down with the smallest click.* “Twelve judges,” *she says mildly.* “I know all their names.” *Xing Lan looks from the Matron to you, and something cool and pleased comes into her face.* “Grey, all twelve. I read them years ago.” *She ticks them off on her fingers.* “Gout. Debts. A second wife who keeps the accounts and spends them. Not one of them is remembered past his own funeral.” *Xuan Ji is silent. Then she laughs, low and warm and rather frightening.* “Mm. That’s worse than anything I could brew.” *She refills all three cups.* “Let the ink do it, then. I’ll save my bitter root for weeds.”`,
      },
      {
        label: "Ask what else she read of them",
        tone: "neutral",
        reply: `*Xing Lan hesitates, and then, unexpectedly, colours.* “The grey has notes in the margin. Heaven’s, not mine.” *She does not look at the Matron.* “Beside him it said: ‘Formation patriarch. Courts the spring-keeper eleven years. Of no consequence.’” *Xuan Ji sets her cup down without a sound.* “I was three hundred and something, and still reading under a blanket,” *Xing Lan says.* “I underlined it. Every spring he planted her a new path, and every spring she told him it went in circles, and walked it anyway.” *She turns the peach stone in her fingers.* “It was my favourite story in the whole book.” *For once the Matron does not say ‘Mm’. She lays her cheek against the Saintess’s hair and leaves it there.*`,
      },
    ],
    close: `*The stills tick as they cool. Stars wheel slowly across the painted dome and the real sky above it.* *Past midnight the Saintess, who as a rule reads the sky until dawn, falls asleep on the Matron’s shoulder in the middle of a sentence about comets.* *Xuan Ji does not move. She hums something old and southern and lets the tea go cold.* *When the Saintess wakes at the second bell, her chart for the night lies unwritten and a cup of tea stands at her elbow, still warm. She drinks it before she looks at the sky.*`,
  },

  /* ---------------------------------------------------------------- Feng Ling and Chi Yue: the bird that burns its cage */
  {
    id: "duo_fengling_chiyue",
    kind: "duo",
    members: ["fengling", "chiyue"],
    title: "First to Blink",
    place: "A Terrace Above the Rim",
    pages: [
      `*The ninety-nine-day eclipse has turned the whole Abyss the red of the inside of a cup, and the exiles have lit fires along the terrace above the rim to watch it.* *War-Queen Feng Ling walks out between the braziers alone, red cloak snapping in the void wind, sabre on her hip, and stops three paces from the Matriarch of the Eclipse.* *It is parley law in the Wastes: when two banners meet, the captains walk out alone and state their terms before anyone draws. First to blink follows.* *Chi Yue, who has heard of this from you, steps in until there is a hand’s breadth between them.* “Thirty-five,” *she says, looking her up and down.* “I’ve wine in my cellar older than your mountains.” “Thirty thousand,” *says Feng Ling.* “And you still stand like someone waiting for a charge.” *Neither of them blinks.*`,
      `*They do not blink.* *The fires roar. An exile drops a cup. You pour wine for three and drink yours, and the eclipse does not move, and neither do they.* *At last a cinder drifts between their faces and they blink at precisely the same instant, and glare at each other for it.* “Draw,” *says Chi Yue, disgusted.* “Draw,” *says Feng Ling, delighted.* *They sit by the nearest brazier, which is as close as either will come to admitting the other is tired.* “Your banners,” *says Chi Yue.* “Every one has a little bird stitched in the corner. I looked.” “Ma drew it in the cookfire ashes every night, to make me sleep,” *says Feng Ling.* “Said a phoenix is the only bird nobody can sell. It burns its cage down and walks off.” *She stops, looks up at the torn sky, and then at the woman who tore it.*`,
      `“The camp women told a story,” *Feng Ling says slowly.* “A goatherd who climbed the sky with her bare hands and tore it when it wouldn’t hold her. Ma told it badly. I thought she’d made it up.” *She stares at the Matriarch.* “She was drawing you. Every night, to put a camp brat to sleep.” *Chi Yue stops moving altogether, which on her is a kind of shouting.* *Then she turns up her left palm, the one she always turns down before anyone can look, and shows the War-Queen the old white scar across it.* “The last handhold,” *she says.* “Mine’s in front, girl. I was going up.” *Her crimson eyes rest, without a trace of softness, on the way Feng Ling sits: back to the fire, never to the dark.* “Yours is behind, I think. You were going away.” *She does not ask to see it.* “Both of us were going somewhere nobody meant us to.”`,
    ],
    ask: `“Parley law says the first to blink follows, villain, and the two of us blinked together. So you settle it: which of us follows the other?”`,
    answers: [
      {
        label: "“Neither. You walk side by side.”",
        tone: "righteous",
        warms: "fengling",
        reply: `“Side by side.” *Feng Ling snorts.* “That’s not in any parley law.” “It is now,” *says Chi Yue, who makes laws when she is bored.* “Write it down, girl. First law of the Rim.” *Feng Ling squints at her.* “Takes me four nights to write an insult.” “Then take five, and make it a good one.” *Chi Yue holds out her scarred left hand, palm up, as she showed it.* *Feng Ling looks at it as she would at a flag of truce. Then she clasps it soldier-fashion, wrist to wrist, and does not let go first; neither does the Matriarch.* “Draw,” *they say together, and this time neither of them minds.*`,
      },
      {
        label: "Settle it. Race to the island.",
        tone: "demon",
        warms: "chiyue",
        reply: `*Chi Yue’s grin shows every tooth.* “Now that’s a parley.” *The nearest rubble-island hangs off the rim on its old chains, a long way out over the void.* *They go hand over hand along the chain side by side, red cloak and black lace snapping in the wind, while the exiles crowd the terrace and Marshal Tu’s wardens open a book.* *Feng Ling climbs like a woman storming a wall: fast, furious, all at once. Chi Yue climbs as if she has done it before, which she has, and slaps the island’s rock a hand’s breadth ahead.* “Going up,” *she says, and shows the scarred palm.* “I told you.” *Feng Ling hangs off the chain, laughing too hard to swear.* “Again at the next eclipse. Ninety-nine days. Bring that wine.”`,
      },
      {
        label: "Ask Feng Ling to tell the story",
        tone: "neutral",
        reply: `*Feng Ling scowls at you, then at the fire, and tells it.* *She tells it badly, as her Ma did: the goatherd, the stolen book, the climb, eleven days, the sky tearing.* *She gets the number of days right without being told, and Chi Yue, who corrects everyone, corrects nothing.* *When it is done the Matriarch sits with her scarred palm open on her knee until the brazier settles.* “Thirty thousand years,” *she says at last, very dry,* “and I’ve finally heard it told by someone who didn’t get it from Heaven.” *She fills the War-Queen’s cup herself.* “Your mother had taste in stories, girl. Tell it to me again at the next eclipse. Worse, if you can.”`,
      },
    ],
    close: `*The eclipse holds. The exiles drift away from the fires one by one, and the two of them stay, legs over the rim, arguing about sabres and mountains and the proper way to tear a sky.* *When the red light pales at last, there is a phoenix drawn in the cold ash of the nearest brazier: crooked, one wing too long, by a hand thirty thousand years old that has never drawn anything.* *The wardens are told not to sweep it. They don’t.*`,
  },
];
