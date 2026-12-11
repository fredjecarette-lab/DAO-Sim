// The Throne Audience's eight offices: who suits each seal, what it gives, and what a holder says on taking it.
// Fits are companion ids; a fitting holder gives the full effect, anyone else 60% (game/throneBonus.ts).
import type { OfficeDef, OfficeId } from "../../types/throne";

export const OFFICES: OfficeDef[] = [
  {
    id: "chancellor",
    name: "Grand Chancellor",
    seal: "相",
    minChapter: 3,
    fits: ["xiewuyou", "zhaolinyu", "liuqing"],
    effects: { tributeMult: 0.1, ventureMult: 0.05 },
    perk: "Stones +10% · ventures +5%",
    sealLines: {
      xiewuyou:
        "*He accepts the seal with both hands, as if it might bite, and smiles as if he hopes it will.* “The Annals of Ash say a minister is only a stone on another man's board. Then let me be the stone that wins the game, my lord.”",
      zhaolinyu:
        "*She clicks one abacus bead before she takes it.* “Noted. Salary, terms, a desk with a view of the treasury.” *Then the counting stops.* “Thank you. I won't waste it.”",
      liuqing:
        "*She weighs the seal in her palm like a secret she has just been sold.* “The whole court's ledgers, patron? Shall we say… you trust me, I enjoy it, and every debtor in the realm regrets it?” *A soft hum.*",
      generic:
        "*The seal passes from your hand into theirs, and for a moment the hall is very quiet.* “The Chancellor's seal. I will keep Cloudpeak's accounts as if they were my own, Sovereign.”",
    },
  },
  {
    id: "justice",
    name: "Minister of Justice",
    seal: "刑",
    minChapter: 3,
    fits: ["yanluo", "hanfeng", "duguxue"],
    effects: { dreadMult: 0.25, orderGuard: 0.5 },
    perk: "Dread +25% · Order holds",
    sealLines: {
      yanluo:
        "*He turns the seal over once, reading the characters as he would a verdict.* “Two hundred years I carried out other men's sentences. Now I write them.” *Something that might be a smile.* “I will be fair, Sovereign. Fairness frightens people far more than cruelty.”",
      hanfeng:
        "*He wipes his palm on his robe before he takes it, which only makes it worse.* “Heh. They threw me out of the palace guard for hitting the wrong noble. Now I get to choose which ones.” *He sobers.* “I'll hold the line, Sect Master. Fair and plain.”",
      duguxue:
        "*She grips the seal like a sword hilt and grins.* “A judgement is just a cut you think about first. I can think. A little.” *She tucks it into her belt.* “By the Tomb, nobody leaves my hall unjudged.”",
      generic:
        "“The Minister's seal.” *They bow low and do not rise at once.* “Cloudpeak's law will be kept, even when it is inconvenient. Especially then.”",
    },
  },
  {
    id: "physician",
    name: "Grand Physician",
    seal: "醫",
    minChapter: 3,
    fits: ["guwen", "shenlian", "linyue", "yaoling"],
    effects: { injuryReduce: 0.15, detox: 0.15 },
    perk: "Injuries −15% · detox +15%",
    sealLines: {
      guwen:
        "“Hm.” *He takes the seal in one hand and your wrist in the other, out of habit.* “Your pulse is steady. Good. You'll need it, Brother; I intend to make the whole court take its medicine.”",
      shenlian:
        "*She takes the seal, looks you up and down, and smiles slowly.* “Grand Physician. Every pulse in the court, mine to take.” *She taps your chest.* “Starting with yours, little Sovereign. Don't look so nervous. I have warm hands.”",
      linyue:
        "*She holds the seal against her chest as if it might break.* “Me? I… I'm sorry, I mean, thank you, Senior Brother.” *A breath, then firmer.* “Nobody in this sect will be left untended. I promise.”",
      yaoling:
        "“Mm-hm!” *She sniffs the seal, then hugs it.* “When I was a sprout, the physician of this valley was a toad. A very wise toad. I'll be better, Sunlight. I'll count every patient in leaves!”",
      generic:
        "*They take the seal with clean, careful hands.* “The Grand Physician's seal. Every wound in the sect is mine to mend now, the Sovereign's first of all.”",
    },
  },
  {
    id: "spymaster",
    name: "Spymaster",
    seal: "影",
    minChapter: 4,
    fits: ["qingcheng", "liuqing", "sutang", "huaqian"],
    effects: {},
    perk: "Hidden rulings shown",
    sealLines: {
      qingcheng:
        "*She does not take the seal at once; she reads the terms first.* “The shadow seal. Every whisper in your realm, collected, catalogued and owed to you.” *Then she takes it.* “Consider the contract signed, my lord. I keep the receipts.”",
      liuqing:
        "“The shadows, patron?” *She laughs softly, and the seal vanishes into her sleeve.* “I have sold secrets, bought them, and kept the best ones. Now I keep them all for you. Shall we say… for free?” *A hum.* “Almost.”",
      sutang:
        "“You didn't hear it from me, but I already know who's going to hate this!” *She snatches the seal, then goes very still.* “Thank you. I won't miss a word. Not one.”",
      huaqian: "*She takes it without a sound.* “Shadows. Mine.” *A pause.* “Attempt eleven. Not on you.”",
      generic:
        "*They take the seal, and it seems to sink into the shadow of their sleeve.* “The Spymaster's seal. Whatever is whispered about Cloudpeak, you will hear it first.”",
    },
  },
  {
    id: "envoy",
    name: "Envoy to the Sects",
    seal: "使",
    minChapter: 4,
    fits: ["luchen", "baizhan", "qingxue"],
    effects: { renownMult: 0.25, pressurePerDay: -1 },
    perk: "Renown +25% · Alliance −1/day",
    sealLines: {
      luchen:
        "“Big Brother {surname}!” *He takes the seal in both hands, eyes shining.* “Master always said a sword that speaks for many must be kept clean. I'll carry Cloudpeak's word to every sect, and I won't bend it once!”",
      baizhan:
        "*He nods first, then takes the seal.* “Road's long between the sects, Brother. I've walked most of it.” *He tucks it inside his coat, over his heart.* “Your word will arrive. Whole.”",
      qingxue:
        "*She accepts the seal with a precise, formal bow.* “Sect Master {surname}. First, I will speak for Cloudpeak truthfully. Second, I will not flatter Azure Peak. Third…” *She hesitates.* “Third, thank you. That is all.”",
      generic:
        "*They take the seal and bow to the four directions, as envoys do.* “The Envoy's seal. Cloudpeak's word will be heard in every sect hall, and heard with respect.”",
    },
  },
  {
    id: "marshal",
    name: "Marshal of Hosts",
    seal: "帥",
    minChapter: 6,
    fits: ["yanfeiyan", "lingxiao", "tieshan", "qinshuang"],
    effects: { campaignMult: 0.08 },
    perk: "Campaign power +8%",
    sealLines: {
      yanfeiyan:
        "*He takes the seal in a fist that has held too many rosters.* “How many?” *He answers himself.* “All of them, now. Noted, carry on.” *Then, lower.* “Has the host eaten, my lord? Good. Then I'll take it.”",
      lingxiao:
        "*He receives the seal on both palms and bows to the exact depth the old manuals prescribe.* “The Marshal's seal. The hosts will be kept in good order, Sect Master, and I will report daily.” *A pause.* “Briefly. I know you dislike long reports.”",
      tieshan:
        "*He turns the seal over once, the way he checks a shield for cracks.* “Hm. Heavy.” *He tucks it away.* “I'll stand in front, Sect Master. That's most of the job. And somebody has to see the men are fed.”",
      qinshuang:
        "“The Marshal's seal? Mine?” *She snatches it and holds it up like a trophy.* “That's one! Every host in the realm, and I'm counting.” *Then, red to the ears.* “…Thank you. That doesn't count as going soft.”",
      generic:
        "*They take the seal and grip it like a banner pole.* “The Marshal's seal. When Cloudpeak marches, it will march in step, Sovereign, and come home in step.”",
    },
  },
  {
    id: "works",
    name: "Master of Works",
    seal: "工",
    minChapter: 6,
    fits: ["yanming", "xiuyin", "tieshan"],
    effects: { worksDiscount: 0.08 },
    perk: "Hall upgrades −8%",
    sealLines: {
      yanming:
        "*She hefts the seal and laughs from the belly.* “Lighter than my hammer, Sovereign. Don't think that means I'll go easy on your halls.” *She raps a pillar with her knuckles.* “Hear that? Badly tempered. Leave it with me.”",
      xiuyin:
        "*She holds the seal level on her palm, as if measuring it.* “Every hall is an array, Sect Master, if the beams are laid at the right intervals. Lovely… efficient, I mean.” *A small bow.* “Not one stone wasted. …mm.”",
      tieshan:
        "*He looks at the seal, then up at the cracked eaves.* “Walls I know. Mostly from the outside, climbing.” *Deadpan.* “I'll make ours hard to climb, Sect Master.”",
      generic:
        "*They take the seal with dusty, careful hands.* “The Master of Works. Every beam and every stair at Cloudpeak is mine to mend now, and none of them will fall on you.”",
    },
  },
  {
    id: "astrologer",
    name: "Court Astrologer",
    seal: "星",
    minChapter: 9,
    fits: ["moqing", "qingmo"],
    effects: { breakBonus: 3 },
    perk: "Breakthrough +3%",
    sealLines: {
      moqing:
        "*He holds the seal up against the sky beyond the doors, as if checking it against the stars.* “The heavens wrote this day down for me long ago, young master. I laughed at it then.” *A wry smile.* “It was written. Now let us see what we write.”",
      qingmo:
        "*She examines the seal's base before she accepts it, as one checks a document's provenance.* “Strictly speaking, astrology is a footnote to the Annals. A long footnote.” *She takes it.* “Accepted, Sect Master. The record will show you chose well.”",
      generic:
        "*They take the seal and turn its carved star to the window.* “The Astrologer's seal. When the sky shifts against Cloudpeak, you will hear of it before the sky does.”",
    },
  },
];

export const OFFICE_IDS: OfficeId[] = OFFICES.map((o) => o.id);

export const officeDef = (id: OfficeId): OfficeDef => OFFICES.find((o) => o.id === id)!;
