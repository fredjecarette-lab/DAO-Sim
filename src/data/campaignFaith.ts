// One line per realm and verdict for the verdict that keeps faith with the path you have walked (the stance you
// took in the chapter's story, or your path overall): the realm notices you stayed true to yourself.
// Shown under that verdict on the verdict screen (components/world/CombatPanel.tsx).

export const CAMPAIGN_FAITH: Record<string, { help: string; takeover: string; destroy: string }> = {
  azure_mist_valley: {
    help: "Fairy Yun Xi watches you spare the springs and the boy both, and understands, at last, what kind of villain you are.",
    takeover: "Yun Xi sees the smile you wore while Lin Feng's own pride undid him, and decides she would rather have it on her side.",
    destroy: "The valley will tell this as the night the villain of Cloudpeak behaved exactly as written. Only you know you wrote it first.",
  },
  crimson_lotus_gorge: {
    help: "Chi Lian laughs at your mercy, and then, when she thinks no one is looking, stops laughing and simply watches you.",
    takeover: "Chi Lian has played games with men for three hundred years and has never yet poured first. Tonight she fills your cup before her own, and the Gorge talks of nothing else.",
    destroy: "Every purse that paid for the wanderer’s peach blossoms is empty by dawn, and the rim sects learn what it costs to buy a hero in Chi Lian’s Gorge.",
  },
  jade_merchant_city: {
    help: "The heiress's houses keep their halls and their honour, and the Metropolis remembers which villain balanced its books.",
    takeover: "Every contract in the Metropolis now carries your seal in a corner nobody reads. Princess Feng Zhi reads it, and smiles.",
    destroy: "The treasuries that bought Fang Yi his luck stand empty, and every merchant in the city learns to price your name.",
  },
  emerald_bamboo_sanctuary: {
    help: "Matron Xuan Ji's springs run sweet again, and the herb-spirits leave a lingzhi on your path, as if they had been waiting.",
    takeover: "The Sanctuary keeps its gardens and gives you its cauldron's tithe, and Xuan Ji calls it the wisest bargain of her widowhood.",
    destroy: "Heaven’s cauldron rings hungry over an empty vein, and every elder in the Sanctuary finally hears what it had been eating.",
  },
  frostveil_domain: {
    help: "Queen Leng Shuang thanks no one, and does not thank you. She has every brazier on the road south lit for your going, which in a Frostveil short of coal is louder than thanks.",
    takeover: "The star-readers' tables are rewritten in your hand, and the Queen, reading them, finds she does not object.",
    destroy: "The altar that fed the destined consort lies broken, and the Frostveil court learns that silence can be a verdict.",
  },
  ashen_blade_wastes: {
    help: "The war-god's soldiers march home with their wages and their lives, and War-Queen Feng Ling drinks to the villain who sent them.",
    takeover: "Feng Ling watches the war-god’s own legion fall in behind your banner and laughs like war drums. “Eighteen years I spent buying banners. You took his with one charge. I’m keeping you.”",
    destroy: "The legion's forges are cold and its banners empty. The Wastes remember the war-god's fall as the day the ash rose.",
  },
  velvet_abyss_citadel: {
    help: "Empress Ye Mo, twelve centuries bored, is genuinely surprised by your mercy, and decides she likes being surprised.",
    takeover: "The coup is yours, the throne is hers, and the Velvet Abyss understands that both of you are in on the joke.",
    destroy: "The violet spires are dark, and nineteen years of Cardinal Yin’s husbandry with them. Ye Mo has the ashes swept into the moat and calls it housekeeping.",
  },
  immortal_citadel: {
    help: "Hua Qing enters your name in the Citadel’s roll of allies with her own brush, which she has not lifted for anyone’s name in a thousand years.",
    takeover: "Hua Qing has the Tribunal’s seal set beside her own on the Cloud Hall table, the two the same height, and lets the judges look at them for an hour before she speaks.",
    destroy: "The Tribunal’s ledgers burn on the Verdict Stair, and Gu Qingcheng, who copied them for nine years, stands close enough to feel the fire on her face.",
  },
  starfall_celestial_court: {
    help: "Saintess Xing Lan closes the last chart and admits, startled, that she did not read this ending anywhere.",
    takeover: "Two readers, one Court: Xing Lan writes your name beside hers in the margins, in a hand only you two can read.",
    destroy: "The astrolabes are broken and the charts dark. Heng's mandate ends tonight, as you promised yourself it would.",
  },
  crimson_eclipse_abyss: {
    help: "Matriarch Chi Yue watches you free what you could have devoured, and sends her own cook down to your camp with the good wine. Her exiles have never seen her feed a guest.",
    takeover: "Chi Yue sees the Echo Legion’s last ranks kneel to you, unwritten, and leans forward on her throne, which none of her exiles can remember her doing. “Now I want to see how this ends.”",
    destroy: "The Eclipse’s blood-core is yours, and every immortal court hears of it by morning. Chi Yue hears it first, and says nothing at all.",
  },
};
