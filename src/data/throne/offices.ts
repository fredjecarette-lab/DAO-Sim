// The Throne Audience's eight offices: who suits each seal, what it gives, and what a holder says on taking it.
// Fits are companion ids; a fitting holder gives the full effect, anyone else 60% (game/throneBonus.ts).
// The court is built around its women and the realm maidens: every office has women among its best fits, listed
// first, and the men keep a place among them. A realm maiden who keeps her domain sits at court on audience days
// once her realm is won (game/throneBonus.ts maidenAtCourt).
import type { OfficeDef, OfficeId } from "../../types/throne";

/** The ten realm maidens: the domain sovereigns, who may hold a seal while they keep their own courts. */
export const REALM_MAIDENS = ["yunxi", "chilian", "fengzhi", "xuanji", "lengshuang", "fengling", "yemo", "huaqing", "xinglan", "chiyue"];

export const OFFICES: OfficeDef[] = [
  {
    id: "chancellor",
    name: "Grand Chancellor",
    seal: "相",
    minChapter: 3,
    fits: ["waner", "fengzhi", "zhaolinyu", "liuqing"],
    effects: { tributeMult: 0.1, ventureMult: 0.05 },
    perk: "Stones +10% · ventures +5%",
    sealLines: {
      waner:
        "*She takes the seal between two fingers, like a ticket to the best seat in the house.* “Grand Chancellor~ The purse, the ledgers, and every merchant in the realm waiting in the wings for his cue.” *It vanishes into her sleeve.* “Don’t look so worried, my saint. I only rob people who bore me.” *Softer.* “I’ll make this the best act you’ve ever watched, {name}.”",
      fengzhi:
        "*She taps the seal against her lips, as she does her own, before she accepts it.* “It is decreed…” *A faint smile.* “We kept the Metropolis’s treasury eight years on tariffs and nerve, Sect Master. Now its charter sits at Cloudpeak’s table on audience days, and Our board has grown by a province.” *The royal We slips.* “I will not lose you a single stone.”",
      xiewuyou:
        "*He accepts the seal with both hands, as if it might bite, and smiles as if he hopes it will.* “The Annals of Ash say a minister is only a stone on another man’s board. Then let me be the stone that wins the game, my lord.”",
      zhaolinyu:
        "*She clicks one abacus bead before she takes it.* “Noted. Salary, terms, a desk with a view of the treasury.” *Then the counting stops.* “Thank you. I won’t waste it.”",
      liuqing:
        "*She weighs the seal in her palm like a secret she has just been sold.* “The whole court’s ledgers, patron? Shall we say… you trust me, I enjoy it, and every debtor in the realm regrets it?” *A soft hum.*",
      generic:
        "*The seal passes from your hand into theirs, and for a moment the hall is very quiet.* “The Chancellor’s seal. I will keep Cloudpeak’s accounts as if they were my own, Sovereign.”",
    },
  },
  {
    id: "justice",
    name: "Minister of Justice",
    seal: "刑",
    minChapter: 3,
    fits: ["lengshuang", "yemo", "shenyi", "duguxue"],
    effects: { dreadMult: 0.25, orderGuard: 0.5 },
    perk: "Dread +25% · Order holds",
    sealLines: {
      lengshuang:
        "*She does not kneel to take it; she has never knelt. She inclines her head one degree, which in Frostveil is the same thing.* “Frostveil keeps a Winter Law, and We have kept it with Our own hands.” *The seal vanishes into her white sleeve.* “On audience days We will sit in your hall and keep yours. Kneel…” *She stops herself.* “Not you. That is all.”",
      yemo:
        "*She turns the seal in her fingers like a sweet she has not decided to eat.* “Twelve centuries we have judged the Velvet Abyss, villain, and it has never once surprised us.” *Then, interested, she drops to ‘I’.* “Your hall might. On audience days I will leave my obsidian throne empty and sit among your ministers, and the Abyss will learn what it looks like when I choose to be fair.”",
      shenyi:
        "*She receives the seal on both palms and bows to the exact depth the Pavilion prescribes, then a little deeper.* “This one requests leave to say something improper.” *She does not wait for it.* “The Tribunal taught her to pass sentence without a hearing. Under this seal, everyone will be heard twice.” *Her composure cracks.* “Thank you, Sect Master. This one is… very glad.”",
      yanluo:
        "*He turns the seal over once, reading the characters as he would a verdict.* “Two hundred years I carried out other men’s sentences. Now I write them.” *Something that might be a smile.* “I will be fair, Sovereign. Fairness frightens people far more than cruelty.”",
      hanfeng:
        "*He wipes his palm on his robe before he takes it, which only makes it worse.* “Heh. They threw me out of the palace guard for hitting the wrong noble. Now I get to choose which ones.” *He sobers.* “I’ll hold the line, Sect Master. Fair and plain.”",
      duguxue:
        "*She grips the seal like a sword hilt and grins.* “A judgement is just a cut you think about first. I can think. A little.” *She tucks it into her belt.* “By the Tomb, nobody leaves my hall unjudged.”",
      generic:
        "“The Minister’s seal.” *They bow low and do not rise at once.* “Cloudpeak’s law will be kept, even when it is inconvenient. Especially then.”",
    },
  },
  {
    id: "physician",
    name: "Grand Physician",
    seal: "醫",
    minChapter: 3,
    fits: ["linyue", "shenlian", "yaoling", "xuanji"],
    effects: { injuryReduce: 0.15, detox: 0.15 },
    perk: "Injuries −15% · detox +15%",
    sealLines: {
      guwen:
        "“Hm.” *He takes the seal in one hand and your wrist in the other, out of habit.* “Your pulse is steady. Good. You’ll need it, Brother; I intend to make the whole court take its medicine.”",
      shenlian:
        "*She takes the seal, looks you up and down, and smiles slowly.* “Grand Physician. Every pulse in the court, mine to take.” *She taps your chest.* “Starting with yours, little Sovereign. Don’t look so nervous. I have warm hands.”",
      linyue:
        "*She holds the seal against her chest as if it might break.* “Me? I… I’m sorry, I mean, thank you, Senior Brother.” *A breath, then firmer.* “Nobody in this sect will be left untended. I promise.”",
      xuanji:
        "*She pours two cups before she touches the seal, and makes you drink first.* “Mm. The Sanctuary’s springs have mended every cultivator who could climb to them for two hundred years, young man.” *She takes it at last, unhurried.* “Now they come to Cloudpeak on audience days, in my kettle. We’ll see who needs them most.”",
      yaoling:
        "“Mm-hm!” *She sniffs the seal, then hugs it.* “When I was a sprout, the physician of this valley was a toad. A very wise toad. I’ll be better, Sunlight. I’ll count every patient in leaves!”",
      generic:
        "*They take the seal with clean, careful hands.* “The Grand Physician’s seal. Every wound in the sect is mine to mend now, the Sovereign’s first of all.”",
    },
  },
  {
    id: "spymaster",
    name: "Spymaster",
    seal: "影",
    minChapter: 4,
    fits: ["qingcheng", "liuqing", "sutang", "huaqian", "chilian"],
    effects: {},
    perk: "Hidden rulings shown",
    sealLines: {
      qingcheng:
        "*She does not take the seal at once; she reads the terms first.* “The shadow seal. Every whisper in your realm, collected, catalogued and owed to you.” *Then she takes it.* “Consider the contract signed, my lord. I keep the receipts.”",
      liuqing:
        "“The shadows, patron?” *She laughs softly, and the seal vanishes into her sleeve.* “I have sold secrets, bought them, and kept the best ones. Now I keep them all for you. Shall we say… for free?” *A hum.* “Almost.”",
      sutang:
        "“You didn’t hear it from me, but I already know who’s going to hate this!” *She snatches the seal, then goes very still.* “Thank you. I won’t miss a word. Not one.”",
      huaqian: "*She takes it without a sound.* “Shadows. Mine.” *A pause.* “Attempt eleven. Not on you.”",
      chilian:
        "*She lets the seal steam in her palm, as if it had come up out of her springs.* “Every secret in the Gorge is whispered in my steam, boy. Bathhouses are terrible places to keep quiet.” *A slow, amused look.* “On audience days I’ll carry them up your mountain and pour them in your ear. The Gorge will be furious. I can hardly wait.”",
      generic:
        "*The seal is in their sleeve before you have quite let go of it, and the sleeve looks no heavier.* “The Spymaster’s seal. Whatever is whispered about Cloudpeak, you will hear it first.”",
    },
  },
  {
    id: "envoy",
    name: "Envoy to the Sects",
    seal: "使",
    minChapter: 4,
    fits: ["qingcheng", "huaqing", "qingxue", "mingyue"],
    effects: { renownMult: 0.25, pressurePerDay: -1 },
    perk: "Renown +25% · Alliance −1/day",
    sealLines: {
      qingcheng:
        "*She reads the envoy’s terms twice, as if hunting for the clause she would have slipped in herself.* “Your word, carried to every sect hall in the realm, and weighed like coin when it arrives.” *She takes the seal.* “The sects have bought my secrets for nine years, my lord. Let them learn what I charge for a treaty.”",
      huaqing:
        "*She regards the seal for exactly as long as it deserves.* “Three thousand years I have received envoys on the Cloud Throne. I know precisely how they bore a sovereign.” *She takes it.* “I shall not bore yours. On audience days the Upper Heavens will speak for Cloudpeak through me, and the sects will discover they have been sending envoys to the wrong throne.”",
      luchen:
        "“Big Brother {surname}!” *He takes the seal in both hands, eyes shining.* “Master always said a sword that speaks for many must be kept clean. I’ll carry Cloudpeak’s word to every sect, and I won’t bend it once!”",
      baizhan:
        "*He nods first, then takes the seal.* “Road’s long between the sects, Brother. I’ve walked most of it.” *He tucks it inside his coat, over his heart.* “Your word will arrive. Whole.”",
      qingxue:
        "*She accepts the seal with a precise, formal bow.* “Sect Master {surname}. First, I will speak for Cloudpeak truthfully. Second, I will not flatter Azure Peak. Third…” *She hesitates.* “Third, thank you. That is all.”",
      mingyue:
        "*She plucks the seal from your palm the way she plucks a string.* “An envoy, darling? Every sect hall in the realm, lying to me in a different key.” *A lazy smile.* “I’ll hear every sour note and smile through all of them. You’ll have the true ones by supper.”",
      generic:
        "*Seal in both hands, they bow to the four directions, as envoys have bowed since there were borders to cross.* “The Envoy’s seal. Cloudpeak’s word will be heard in every sect hall, and heard with respect.”",
    },
  },
  {
    id: "marshal",
    name: "Marshal of Hosts",
    seal: "帥",
    minChapter: 6,
    fits: ["fengling", "chiyue", "qinshuang", "ruoxi"],
    effects: { campaignMult: 0.08 },
    perk: "Campaign power +8%",
    sealLines: {
      fengling:
        "*She bites the seal like a coin, the way the quartermasters taught her to test pay.* “Real! Twelve banners I won, Sovereign, and every one asks whose war it marches in next.” *She slaps it against her breastplate.* “Now I’ll tell them. On audience days the Ashen Wastes come into your hall with me, drums and all. Try and stop us.”",
      chiyue:
        "*She does not reach for the seal; she waits until you bring it to her, and smiles when you do.* “Boy. The last host I commanded, I marched into the sky, and tore a hole on the way.” *She takes it, unhurried.* “I have had thirty thousand years to consider what I did wrong. On audience days the Eclipse sits at your court, and your hosts may have the benefit of my mistakes.”",
      ruoxi:
        "*She weighs the seal, then nods once.* “Heavier than a sword. Lighter than a host.” *She counts on her fingers.* “Three things. Drill at dawn. Nobody marches hungry. Nobody retreats without my word.” *A pause, the closest she comes to thanks.* “You chose well.”",
      yanfeiyan:
        "*He takes the seal in a fist that has held too many rosters.* “How many?” *He answers himself.* “All of them, now. Noted, carry on.” *Then, lower.* “Has the host eaten, my lord? Good. Then I’ll take it.”",
      lingxiao:
        "*He receives the seal on both palms and bows to the exact depth the old manuals prescribe.* “The Marshal’s seal. The hosts will be kept in good order, Sect Master, and I will report daily.” *A pause.* “Briefly. I know you dislike long reports.”",
      tieshan:
        "*He turns the seal over once, the way he checks a shield for cracks.* “Hm. Heavy.” *He tucks it away.* “I’ll stand in front, Sect Master. That’s most of the job. And somebody has to see the men are fed.”",
      qinshuang:
        "“The Marshal’s seal? Mine?” *She snatches it and holds it up like a trophy.* “That’s one! Every host in the realm, and I’m counting.” *Then, red to the ears.* “…Thank you. That doesn’t count as going soft.”",
      generic:
        "*Their fist closes round the seal like a hand round a banner pole in a high wind.* “The Marshal’s seal. When Cloudpeak marches, it will march in step, Sovereign, and come home in step.”",
    },
  },
  {
    id: "works",
    name: "Master of Works",
    seal: "工",
    minChapter: 6,
    fits: ["xiuyin", "yanming", "yunxi"],
    effects: { worksDiscount: 0.08 },
    perk: "Hall upgrades −8%",
    sealLines: {
      yanming:
        "*She hefts the seal and laughs from the belly.* “Lighter than my hammer, Sovereign. Don’t think that means I’ll go easy on your halls.” *She raps a pillar with her knuckles.* “Hear that? Badly tempered. Leave it with me.”",
      xiuyin:
        "*She holds the seal level on her palm, as if measuring it.* “Every hall is an array, Sect Master, if the beams are laid at the right intervals. Lovely… efficient, I mean.” *A small bow.* “Not one stone wasted. …mm.”",
      yunxi:
        "*Her mist curls round the seal before her fingers do.* “A hundred and eight terraces I keep in Azure Mist, Sect Master, every wall and spring and stair, and not one has fallen in a century.” *A faint, wry pause.* “Your halls, I am told, fall rather often. On audience days I will climb your stair as my petitioners climb mine, and see that it stays where you put it.”",
      tieshan:
        "*He looks at the seal, then up at the cracked eaves.* “Walls I know. Mostly from the outside, climbing.” *Deadpan.* “I’ll make ours hard to climb, Sect Master.”",
      generic:
        "*They take the seal with dusty, careful hands.* “The Master of Works. Every beam and every stair at Cloudpeak is mine to mend now, and none of them will fall on you.”",
    },
  },
  {
    id: "astrologer",
    name: "Court Astrologer",
    seal: "星",
    minChapter: 9,
    fits: ["xinglan", "qingmo", "shuyao"],
    effects: { breakBonus: 3 },
    perk: "Breakthrough +3%",
    sealLines: {
      xinglan:
        "*She has the seal out of your hand before you have finished holding it out.* “I know. I read this line three pages ago.” *She turns it over, and goes quiet.* “No. I didn’t. It isn’t written anywhere.” *Crisply, to cover it:* “On audience days the Starfall Court reads your sky, Sect Master. I’ll tell you which pages to tear out.”",
      shuyao:
        "*She takes the seal in both hands, with a bow four centuries out of fashion.* “If it please you, this one does not read stars. Her lanterns read them for her: they gutter before the sky changes, as they did the night her groom was called away.” *Very softly.* “This time she will tell someone before it happens.”",
      moqing:
        "*He holds the seal up against the sky beyond the doors, as if checking it against the stars.* “The heavens wrote this day down for me long ago, young master. I laughed at it then.” *A wry smile.* “It was written. Now let us see what we write.”",
      qingmo:
        "*She examines the seal’s base before she accepts it, as one checks a document’s provenance.* “Strictly speaking, astrology is a footnote to the Annals. A long footnote.” *She takes it.* “Accepted, Sect Master. The record will show you chose well.”",
      generic:
        "*The first thing they do with the seal is turn its carved star to the window, to see whether the real ones agree.* “The Astrologer’s seal. When the sky shifts against Cloudpeak, you will hear of it before the sky does.”",
    },
  },
];

export const OFFICE_IDS: OfficeId[] = OFFICES.map((o) => o.id);

export const officeDef = (id: OfficeId): OfficeDef => OFFICES.find((o) => o.id === id)!;
