// Empress Ye Mo's court as a place you walk into: the obsidian palace of the Velvet Abyss Citadel.
// Written to match docs/STORY_BIBLE.md, her court (data/domains/courtsB.ts), her pack (companions/packC.ts) and her
// book design (accent #7b1d63, #e69ad2, peony motif, glyph 夜).

import type { RealmHallDef } from "./types";

export const REALM_HALL_VELVET_ABYSS_CITADEL: RealmHallDef = {
  realmId: "velvet_abyss_citadel",
  companionId: "yemo",
  hallName: "The Hall of Slow Lanterns",
  hallDesc:
    "Black glass floors the hall from wall to wall, so that every courtier walks upon their own reflection, and Shu Yao’s ghost lanterns drift between the pillars like slow blue fish. Violet mist pools beneath the dais, and beside the obsidian throne stands Yan Luo’s headsman’s block, polished like an heirloom. As you enter, the whole court smiles at you at once, which in the Velvet Abyss is a warning, not a welcome.",
  hallArt:
    "The empty throne hall of the Velvet Abyss, 9:16: a floor of black glass reflecting tall obsidian pillars, slow blue ghost lanterns drifting at different heights, violet mist pooling beneath a dais where an obsidian throne carved with peonies stands beside a polished headsman’s block. Palette of deep plum-violet (#7b1d63) with orchid-pink (#e69ad2) highlights, glossy black and fox-fire blue; dim, opulent and dangerous.",
  throneArt:
    "Empress Ye Mo lounging on her obsidian throne in layered black and plum silks fastened with a hundred tiny silver clasps, crowned, chin resting on one hand with gilded nails, a small ivory tablet on the armrest. Ghost lanterns gather near her shoulders; plum-violet and orchid-pink light on black glass, a peony and the glyph 夜 worked into the throne behind her. Amused, languid and utterly in command.",
  chamberArt:
    "Empress Ye Mo alone with the Sovereign in a plain stone room behind her bedchamber: a simple bed under a badly woven blanket, a single lamp, her crown set aside on the floor and the clasps of her gown half undone, sitting close against him with her head on his shoulder. Warm lamplight on grey stone, with plum and orchid silk the only colour; private, quiet and unguarded.",

  places: [
    {
      id: "bazaar",
      name: "The Bone Bazaar",
      glyph: "市",
      desc: "A long market under the palace, roofed by the ribs of some beast that died here before the Abyss had a name, where stalls of spirit ink and fiend cores glow beneath blue fox-fire lamps. Everyone is haggling, everyone is lying, and everyone is enjoying it enormously.",
      notes: [
        "The Bone Bazaar opens when the palace’s last lamp is lit and closes when the first is snuffed, and every price is chalked in spirit ink that fades before morning, so that no price holds for two nights running. Velvet Broker Wu keeps the largest stall, beneath the ninth rib. It is a grave insult to buy without haggling, and merchants have refused to sell to customers who paid the first price asked.",
        "The cellars beneath the stalls are the galleries of the old emperor’s tomb, and Broker Wu rents them out by the yard for storing spirit ink. The rent goes straight to the Empress, who owns the tomb along with everything else he left. Her courtiers say she chose a market for his grave on purpose, so that he would lie listening to people bargain over him for ever.",
        "Old Pang, her taster for three hundred years, sold candied hawthorn under the fourth rib before she took him into the palace, and when he died she had him buried beneath his old stall. Every year on the day he died the Empress buys a stick of hawthorn there herself, with a coin worth the whole cart, and leaves it on the counter untouched. “He still gets the first bite,” she says. “He always did.”",
      ],
      art: "The Bone Bazaar beneath the Velvet Abyss palace in the hour before it opens, 16:9: a long market lane roofed by colossal ancient ribs, stalls heaped with glowing spirit ink and fiend cores under blue fox-fire lamps, prices chalked in fading violet ink, violet mist along the floor, one small merchant far off lighting a lamp. Plum-violet, black and fox-fire blue with orchid-pink accents; glittering and crooked.",
    },
    {
      id: "lanterns",
      name: "The Hall of Soul-Lanterns",
      glyph: "燈",
      desc: "A hall of thousands of paper lanterns hung at every height, each holding a soul’s last light in slow blue, turning gently as if in a current no one can feel. Far down the hall, one red bridal lantern burns among the blue.",
      notes: [
        "Here the ghost bride Shu Yao has kept the Abyss’s dead for four hundred years. Anyone may give her a name and a coin, and a lantern will burn for that soul for one night; a lantern that goes out by itself means its soul has moved on, and the family pour rice wine beneath the empty hook and call it a good day. The lanterns drift toward whatever in a room is most dangerous, so visitors are advised to stand behind someone.",
        "The red lantern is Shu Yao’s own, lit on her wedding night and never once put out; she trims it herself and lets no one else near it. The blue lantern that hangs outside the Empress’s door every night is carried from this hall at dusk. The hall was once the old emperor’s gallery of favourites, and the Empress gave it to a homeless ghost four centuries ago without a word of explanation.",
        "Somewhere in the hall hangs one lantern with no name on it, never lit: the Empress’s own, which Shu Yao is to light on the day Ye Mo dies. Shu Yao has refused for four hundred years and hides it in a new place every spring, and the Empress has never once found it before the next spring came. This year, she tells you, she has stopped looking: “Let her keep it. I no longer intend to need it.”",
      ],
      art: "The Hall of Soul-Lanterns, 16:9: a long dim hall filled with thousands of blue paper lanterns hung at every height and turning gently, one red bridal lantern glowing at the far end. Black and deep plum shadows, ghostly blue light and a single point of crimson; hushed, tender and eerie.",
    },
    {
      id: "caverns",
      name: "The Lamp-Cap Caverns",
      glyph: "菌",
      desc: "Caverns beneath the palace where luminous fungus grows in violet, green and pale gold, so that the moss seems lit from below. Narrow stone paths wind between beds marked with small labels in a fine, spiky hand.",
      notes: [
        "This is the Abyss’s royal poison garden: every cap has a label, cures on the left of the path and deaths on the right, and it is a capital offence to pick either without the Empress’s leave. The poisoners’ guild trains its tasters in these caverns, and a taster’s seat at the Empress’s table is the highest honour her court can give. Visitors are told not to lick their fingers, and most of them obey.",
        "The labels are in the Empress’s own hand, every one of them, and some are more than a thousand years old. The tribute girls of the old court learned their poisons here before their letters, and her courtiers say she still walks the right-hand path once a month to check that nothing has been moved. Fewer know of the bed behind the deadliest ones, of cures for the poisons the old emperor favoured, which she planted herself in her first year on the throne.",
        "In a niche at the very back grows one small violet cap that is in no herbal and does nothing at all: not food, not poison, not medicine. It first sprouted in the straw of her cage on the road south, and she has kept its line alive for twelve hundred years, carrying its spores in her sleeve through every coup. “The first living thing that was mine,” she says, “and entirely useless. I would let the palace burn to save it.”",
      ],
      art: "The Lamp-Cap Caverns beneath the palace, 16:9: vaulted caves of glowing fungus in violet, green and pale gold, narrow stone paths between beds marked by tiny handwritten labels, moss lit from below. Plum-violet, orchid pink and luminous green against black rock; beautiful and poisonous.",
    },
    {
      id: "shaft",
      name: "The Rain Shaft",
      glyph: "雨",
      desc: "A narrow chimney of black rock rising to a coin of violet sky, so far above that its light reaches the floor as thin as thread. Old winch chains hang down its throat, rusted, and one of them is always gently swaying.",
      notes: [
        "The Rain Shaft is the Abyss’s one straight road to the open sky, and the only place where rain reaches the floor, about once a century. The court counts long ages in rains: a minister is ‘two rains old’, a feud ‘older than the last rain’. When it comes, the whole Abyss gathers beneath the shaft for the Rain Feast and stands bareheaded until it stops.",
        "Courtiers who have stood through two Rain Feasts are called ‘twice-wet’ and may sit in the Empress’s presence without leave; there are only two of them, and they sit as often as possible to make the point. The Empress herself has never once stood bareheaded at a Rain Feast. Her people say she watches from a ledge high in the shaft wall, and that one of the hanging chains is hers to climb.",
        "This is how the tribute cages came down: on these chains, lowered from the top of the shaft into the dark while twelve girls watched the sky shrink to a coin. She kept the chains when she took the throne and never let them be cut, because, she says, it is the only road out she never needed. The next rain is due in nine years, and she would like to stand under that one with you, in front of everyone.",
      ],
      art: "The Rain Shaft, 16:9: along the floor of a vast black-rock chasm to a narrow chimney rising to a tiny coin of violet sky, a single thread of pale daylight falling to a small bright coin on the stone, old rusted winch chains hanging down the shaft. Black, grey and soft violet with one pale gold thread of light; vertiginous and holy.",
    },
    {
      id: "ledger",
      name: "The Headsman’s Ledger Hall",
      glyph: "簿",
      desc: "A long hall of plain grey stone, the only room in the palace without black glass, shelved from floor to ceiling with ledgers bound in black leather. At the far end, under a single lamp, stands Yan Luo’s desk, with an open book and a whetstone on it.",
      notes: [
        "Yan Luo came to the Abyss two hundred years ago and offered the Empress his blade on one condition: that he judge every sentence himself before he carries it out. Every name, every charge and his own reasons are written here in his square, careful hand. The ledgers are open to anyone who can read, and the Abyss’s worst criminals come to read their own pages before they meet the block.",
        "One shelf holds a thinner ledger of the sentences he refused to carry out: forty-one in two hundred years. The Empress has overruled none of them. Most of the men and women in it work in the palace kitchens now, and the court says the soup has never been better, nor the knives so carefully counted.",
        "The first ledger on the first shelf is not in Yan Luo’s hand. It is the Empress’s own, begun the night she poured the old emperor his last cup of wine: every life she took in her first thousand years, with her reasons, as honestly as she could bear to write them. She gave it to Yan Luo the day he arrived and asked him to judge her too. He has never told her his verdict, and she has never asked; she asks you not to ask him either.",
      ],
      art: "The Headsman’s Ledger Hall, 16:9: a long plain hall of grey stone, the only one in the palace without black glass, shelved floor to ceiling with black leather ledgers, a single lamp over a plain desk at the far end with an open book and a whetstone. Grey stone and warm lamplight with plum-violet leather spines; severe, quiet and just.",
    },
  ],

  topics: [
    {
      id: "yemo_t_tablet",
      title: "What the ivory tablet counts",
      stage: "aligned",
      text: "*She lifts the little ivory tablet from the armrest and turns it so the lamplight runs along its scratches.* “Surprises, villain. Each time someone does a thing we did not see coming, we mark it.” *A gilded nail taps the first groove.* “For twelve hundred years it stayed blank. We were beginning to think we would be buried with a clean tablet, which is the saddest epitaph we can imagine.” *She counts the marks without looking.* “You have made more of these than the whole Righteous Alliance has in a millennium. It is very irritating.” *You ask what happens when it is full.* *She smiles slowly, and lets the question hang until the lantern above you gutters and steadies.* “Something,” *she says at last.* “We don’t know what yet. That is rather the point. Do try to fill it slowly; we should hate to be surprised before we are ready.”",
    },
    {
      id: "yemo_t_rules",
      title: "Why no one speaks first",
      stage: "aligned",
      text: "“Because they have nothing to say, villain, and we would rather not hear it.” *She waves a lazy hand at the kneeling hall.* “No one speaks first to the Empress. Bore us three times and you are retired to Yan Luo’s block. Tasting poison at our table is the highest honour of the court, and they fight for it.” *A languid smile.* “The old emperor had three hundred rules. We kept the three that frighten people and burned the rest. Fear is cheaper than law, and it doesn’t need clerks.” *She tilts her head.* “You spoke first, the day you walked in. Nobody had done that since the old emperor himself. Half the court expected us to have you killed.” *The nail taps the tablet.* “The other half placed bets. I won.”",
    },
    {
      id: "yemo_t_meiying",
      title: "The fox and the earrings",
      stage: "sworn",
      text: "*She sighs the long, contented sigh of a woman discussing a favourite enemy.* “Mei Ying. Last of the Nine-Tails Illusion Clan, nine hundred years old and still twelve in every way that matters.” *She touches one bare earlobe.* “She has been stealing my black pearl earrings for four centuries. She wears them to court, denies it while wearing them, and returns them when she’s bored, usually on my pillow. Once, for a whole afternoon, she stole the throne.” *A languid shrug.* “I let her keep it till supper. She hated it. Too much listening.” *Her voice drops, careless and not careless at all.* “Hunters burned her clan’s warren two hundred years ago. I keep her close because she is the cleverest thief in the Abyss.” *A pause.* “And because I would like her to be happy, villain, which is far more embarrassing. Don’t tell her.”",
    },
    {
      id: "yemo_t_yanluo",
      title: "A headsman with conditions",
      stage: "sworn",
      text: "“He came down the violet road two hundred years ago with an axe on his back and a condition in his mouth.” *She smiles at the memory.* “That he judge every sentence himself. No one had ever bargained with me at the door of my own hall. I nearly had him killed for the novelty.” *She lifts her cup.* “Instead I gave him the block. He has refused forty-one of my sentences since, and I have not overruled one.” *Her smile thins.* “When the Cardinal’s gold came, he was tempted. I saw it in his face for a day and a night. Then he came and told me how much, to the coin.” *Her fan closes.* “I forgave him, once. He has never needed it again. He is the only man in the Abyss I would let stand behind me with a blade, villain.” *Her eyes rest on you.* “He has company now.”",
    },
    {
      id: "yemo_t_chair",
      title: "Thrones are only chairs",
      stage: "pact",
      text: "*She runs a gilded nail along the arm of the second chair, the black glass one a hand’s breadth lower than her own.* “Chi Yue said it to me when I was a hundred and something and very pleased with my stolen throne. ‘It’s only a chair, child.’” *Her voice does a fair imitation of one thirty thousand years old.* “I spent eleven centuries proving her wrong. I filled this hall with fear and black glass and rules, so that no one could ever look at that seat and see furniture.” *She settles herself across your knees, in your chair, as if it were the most natural thing in the world.* “Then I had this one made for you, and sat in it, and found that she was right, and that I didn’t mind.” *She smiles, wicked and soft.* “A chair is where you sit with someone. She is never to hear that from me, villain. Or from you.”",
    },
    {
      id: "yemo_t_emperor",
      title: "The emperor she replaced",
      stage: "pact",
      text: "*She is quiet for so long that the lanterns drift closer to listen.* “He was not born cruel, the old maids said. He was born bored. Cruelty was the last thing that still surprised him, so he collected it, the way other men collect jade.” *She turns her cup slowly.* “Twelve of us came down in cages. Within ten years I had his throne, his court and his tomb, and he had a cup of wine I poured myself.” *No smile at all.* “For twelve hundred years I have looked in mirrors for his face. Every time I am bored, I check.” *She pushes the cup away from her, and when she looks up the royal ‘we’ is nowhere in her.* “That is why the tablet matters, villain. Every mark is a day I didn’t turn into him. You have given me more of those days than anyone alive.”",
    },
    {
      id: "yemo_t_clasps",
      title: "A hundred clasps",
      stage: "wed",
      text: "*She lies across the black silk with her crown on the floor, watching you count.* “Eighty, when I came to the throne. A gown that takes an hour to open is a gown no one can hurry an empress out of.” *Her voice is low and amused.* “Every assassin who ever reached my bed gave up somewhere in the forties. I had the number raised to a hundred the year the Cardinal began writing to my ministers.” *She stretches, slow and luxurious, and silver glints all down her side.* “And then I had twenty more added, for you alone, purely so you would have to take your time.” *She catches your hand at the fifty-third and holds it there, eyes heavy.* “You are the only man who has ever reached the last one, husband. I find I like to make you work for it. Keep counting. I’ll know if you skip.”",
    },
    {
      id: "yemo_t_ribbon",
      title: "The ribbon at your waist",
      stage: "wed",
      text: "*She hooks one gilded nail through the black silk ribbon at your waist and draws you closer by it.* “In the Abyss, husband, a ribbon tied by a bride means: this one is spoken for, and I will poison anyone who disputes it.” *She smiles against your jaw.* “The custom is old. The emperor’s girls were given ribbons too, of course: red ones, tied by his steward, with the price written on the end.” *Her fingers smooth the knot, very gently.* “I tied this one myself. Black Abyss silk, from a bolt I had woven the year I took the throne and never found a use for.” *She tugs once, and the knot holds.* “Twelve centuries in a chest, waiting to be worth tying. Wear it to court. Wear it to bed. Wear it up your mountain, so they all know whose you are.” *A wicked look.* “And whose I am. Mostly that.”",
    },
    // Asked only when they hold (game/realmHall.ts topicShown): how Ye Xuan ended (ch8), her couple in the Concord.
    {
      id: "yemo_t_two_crowns",
      title: "Two crowns in one hall",
      stage: "sworn",
      req: { anyFlag: ["ye_xuan_exploited"] },
      text: "*The white bone throne beside hers is empty this evening; the prince has gone to inspect the Rain Shaft, which means he has gone to be seen inspecting it.* “He signs everything I put in front of him,” *she says,* “and reads nothing, and the ministers adore him for it.” *She taps the bone arm with one gilded nail.* “The Script wrote a tyrant’s fall and an heir’s rise. You brokered a peace instead, over the Cardinal’s abandoned banners, and now the Abyss has two rulers and both of them answer your letters first.” *Her mouth curves.* “I sat in that throne room meaning to kill him, villain. Now I have to remember his birthday.” *A pause, quieter.* “He asked me last month whether he would ever be a real emperor. I told him no. I told him he would be something better: a man who knows exactly who holds the knife, and is grateful it isn’t aimed at him.” *Dry:* “He wept. I gave him my handkerchief. The bazaar has a wager on what I am becoming.”",
    },
    {
      id: "yemo_t_his_seat",
      title: "The seat at the foot of her table",
      stage: "sworn",
      req: { anyFlag: ["ye_xuan_released"] },
      text: "*There is a lacquered stool at the foot of her table that was not there before, worn already where someone sits on it every evening.* “His.” *She does not need to say whose.* “He has his mother’s eyes. I knew her. She sang in the old emperor’s palace, and the Script wrote her out of the world the night he was born. I remembered her laugh only when I saw his face.” *She turns her cup.* “I walked into that throne room to kill her son, villain, because the Script wrote him to kill me. You burned his fortune away like paper and left a boy with nobody’s orders in his head, and I looked at him, and there it was.” *A pause.* “So I offered him the stool. He takes it every night, and checks with you before he eats, even when you are three realms away.” *Very dry:* “I have started saving him the dumplings with the most pork. If you tell Mei Ying, I shall have you poisoned mildly.”",
    },
    {
      id: "yemo_t_noodles",
      title: "The noodle stall at the Lantern Gate",
      stage: "sworn",
      req: { anyFlag: ["ye_xuan_harvested"] },
      text: "“I ate at his stall yesterday, in a veil.” *She says it as she would confess to a murder.* “The broth was burnt. He did not recognise me. He gave me an extra egg because I looked tired.” *She sets down her fan.* “Nineteen years the Cardinal farmed a bloodline in him like a crop, and you took it back in one breath and left a foundling standing in my hall with nothing in his hands.” *Her eyes narrow.* “The bazaar wanted to wait for his luck to grow back, and cut it again. They have a word for that. I struck it from the tablet.” *A beat.* “In the Abyss a thing that is harvested twice is a slave, villain. Nobody in my realm is harvested twice. I wrote it on the tablet myself, under the odds.” *Softer:* “I left him a silver for the egg. He chased me down the street to give it back.”",
    },
    {
      id: "yemo_t_yunxi",
      title: "The stone beneath the Rain Shaft",
      stage: "pact",
      req: { partner: "yunxi" },
      text: "*The flat black stone at the foot of the Rain Shaft has been railed off with silk rope, and a guard stands beside it day and night with orders to let no one sweep it.* “It rained,” *she says, before you can ask.* “For exactly as long as a cup of tea, the night the Fairy came down her violet road and sat on that stone with me.” *She runs a gilded nail along the rope.* “Twelve hundred years I have ruled a city that never sees weather. Then a girl from a valley with a mist that misbehaves sits beside me, and the sky remembers how.” *She does not quite look at you.* “I came down a shaft in a cage, villain. She climbed a hundred and eight terraces to reach you, and then fifty-four more to reach me, and measured the halfway with her own feet.” *Very dry:* “I have never been met halfway in my life. I find I cannot stop thinking about the arithmetic.”",
    },
  ],

  strolls: [
    {
      id: "yemo_s_wu",
      placeId: "bazaar",
      text: "*Velvet Broker Wu sees the Empress coming down the Bone Bazaar and goes the colour of old candle wax, then the colour of a man doing sums.* “Majesty! Everything on my stall is a gift!” *Ye Mo sighs.* “You see, villain? It’s impossible to shop.” *She presses her purse into your hand.* “Haggle for us. He must name a real price, and you must call it robbery.” *Wu, sweating, names one.* *You call it robbery.* *He looks at the Empress, then at you, and something like joy breaks over his face.* “Robbery, my lord? This ink is from under the ninth rib!” *Ye Mo leans on your shoulder to watch, delighted.* “Oh, this is wonderful. Take your time.”",
    },
    {
      id: "yemo_s_earrings",
      placeId: "bazaar",
      text: "*At a jeweller’s stall under the fourth rib a woman in fox-red silk is admiring a pair of black pearl earrings in a hand mirror. They are already in her ears.* *Mei Ying turns, sees the Empress, and smiles like a sunrise.* “Majesty. My lord. Aren’t these lovely? I’ve just bought them.” *Ye Mo looks at the earrings, which are hers.* “What did you pay?” *Mei Ying considers.* “Nothing yet.” *The jeweller has fainted.* *Ye Mo takes your arm and walks on without another word.* *Ten paces later she murmurs,* “She’ll wear them to the feast. In front of everyone. Bold.” *She is smiling.* “Remind me to have a third pair made.”",
    },
    {
      id: "yemo_s_shuyao",
      placeId: "lanterns",
      text: "*Shu Yao drifts out between the lanterns to meet you, her veil stirring in no wind, and bows to the Empress so deeply that her hem passes through the floor.* “Majesty. Sect Master.” *Ye Mo inclines her head exactly as far as one queen to another.* “Ghost. You’ve moved it again.” *Shu Yao’s face does not change.* “Moved what, Majesty?” *The ghost bride bows once more, to you, and drifts away up the hall, trimming wicks as she goes.* *Ye Mo watches her with a look you have never seen her give anyone.* “Four hundred years,” *she says.* “She has never once called me cruel. I keep waiting.”",
    },
    {
      id: "yemo_s_label",
      placeId: "caverns",
      text: "*Ye Mo stops at a bed of pale gold caps and crouches, black lace gathered in one hand, to straighten a label that has tipped in the moss.* *The writing on it is hers: spiky, elegant and very old.* “This one we served at a wedding,” *she says.* “Not ours. A duke’s. He had married someone I liked, and then stopped liking her.” *She sets the label straight with one gilded nail.* *You ask what became of the bride.* “She remarried. A fisherman, I think. She sends a dried fish every new year.” *She rises and brushes off her knees.* “Useful things, mushrooms. Most of my kindnesses grow on the right-hand side of the path.”",
    },
    {
      id: "yemo_s_thread",
      placeId: "shaft",
      text: "*At noon the light comes down the Rain Shaft as a single thread, thin enough to hold, and lands on the black rock in a pale coin the size of a palm.* *Ye Mo steps into it without a word and turns her face up.* *For a moment, washed in the only daylight in the Abyss, she looks younger than you have ever seen her, and very far from any throne.* “It lasts as long as a cup of tea,” *she says, eyes closed.* “I used to count it from the cage.” *She holds out her hand without opening her eyes.* “Come and stand in it, villain. There is room for two. I measured.”",
    },
    {
      id: "yemo_s_ledger",
      placeId: "ledger",
      text: "*Yan Luo rises from his desk when you come in, bows exactly as deep to you as to the Empress, and goes back to his whetstone.* *Ye Mo drifts along the shelves, running a nail down the spines.* “He files them by the day the sentence was passed, not the day it was carried out,” *she tells you.* “It drives the clerks mad.” *Yan Luo does not look up.* “No one is judged by when they died, Majesty. Only by what for.” *She smiles at his back.* “You see why I keep him?” *Then, more quietly, her hand resting on the very first ledger on the very first shelf:* “Not that one, villain. Not yet.”",
    },
  ],

  regalia: {
    setName: "Regalia of Night Ink",
    setDesc:
      "Five treasures from the Empress’s own vaults, each of them something that once held her, served her or frightened her, remade for the one man in twelve centuries she has chosen to dress. In the Velvet Abyss gifts are warnings; these are the exception, and she would like that noticed.",
    weaponStyle: "spellcraft",
    pieces: [
      {
        slot: "weapon",
        name: "The Poison-Ink Treaty Brush",
        desc: "A brush of black glass tipped with fox fur Mei Ying swears is not hers, which has signed every treaty with the Empress above the clouds for a thousand years, in ink that kills a careless reader. She gives it so that a second hand may write the Abyss’s answers: the only hand she would ever let forge her own.",
        art: "A long calligraphy brush with a shaft of polished black glass inlaid with a silver peony, a tuft of russet fox-fur bristles wet with glowing plum-violet ink, a thin thread of orchid-pink spell-light curling from its tip. Black, plum and orchid palette, cut out on a plain background.",
      },
      {
        slot: "head",
        name: "The Iron-Pin Crown",
        desc: "A topknot crown of carved obsidian peonies, held by the plain iron pin the Empress stole from the eunuch who locked her cage, sharpened on its bars and kept in her hair for nine years without once being used. “Knowing I could kept me civil,” she says, “and it may do the same for you.”",
        art: "A small topknot crown of black obsidian carved into layered peony petals with plum-violet lacquer in the hollows, pierced by a single plain, rough, dark iron hairpin that looks out of place among the luxury. Black, plum and dull iron tones, cut out on a plain background.",
      },
      {
        slot: "armor",
        name: "Hauberk of the Nailed Floor",
        desc: "The old emperor’s throne hall had hinged centre tiles, through which he liked to watch new girls drop; when Ye Mo took the throne she had them torn up and their black glass cut into scales. The armour hung in her vault for eleven centuries, waiting for someone who would walk down the middle of her hall.",
        art: "A long scale hauberk of black glass plates, each scale polished to a mirror with a faint plum-violet sheen and edged in silver, laced with orchid-pink silk cords and fastened with small silver clasps. Glossy black, plum and orchid palette, cut out on a plain background.",
      },
      {
        slot: "cape",
        name: "Mantle of the Unmasking",
        desc: "The violet velvet mantle the Empress wears alone, unmasked, at the Feast of Unmasking, embroidered over forty years by her seamstress with every secret of her court in a stitch-cipher only its wearer can read. She has added a few of her own near the hem, for you to find.",
        art: "A sweeping mantle of deep plum-violet velvet lined with black silk, its borders densely embroidered with tiny silver and orchid-pink glyphs and peonies like a secret script, a few blue fox-fire sparks caught in the threads, fastened with a black glass clasp. Plum, black and orchid palette, cut out on a plain background.",
      },
      {
        slot: "hands",
        name: "Old Pang’s Tasting Gloves",
        desc: "White silk gloves that turn black at the touch of poison, worn by Old Pang through three hundred years of tasting the Empress’s food before her. She gives them to the only taster she now trusts, so that he, at least, need never trust anyone.",
        art: "A pair of fine white silk gloves, slightly worn at the fingertips, with plum-violet embroidered cuffs and tiny silver clasps at the wrist, one fingertip stained deep black where it once touched poison. White, plum and silver palette, cut out on a plain background.",
      },
    ],
  },
};
