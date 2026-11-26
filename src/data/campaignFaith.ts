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
    takeover: "Chi Lian has played games for three hundred years. She knows a better player when she meets one, and she bows.",
    destroy: "The Gorge learns what the knife at the lantern festival already knew: whoever backs the wanderer pays for it.",
  },
  jade_merchant_city: {
    help: "The heiress's houses keep their halls and their honour, and the Metropolis remembers which villain balanced its books.",
    takeover: "Every contract in the Metropolis now carries your seal in a corner nobody reads. Princess Feng Zhi reads it, and smiles.",
    destroy: "The treasuries that bought Fang Yi his luck stand empty, and every merchant in the city learns to price your name.",
  },
  emerald_bamboo_sanctuary: {
    help: "Matron Xuan Ji's springs run sweet again, and the herb-spirits leave a lingzhi on your path, as if they had been waiting.",
    takeover: "The Sanctuary keeps its gardens and gives you its cauldron's tithe, and Xuan Ji calls it the wisest bargain of her widowhood.",
    destroy: "Heaven's cauldron goes hungry, as you always meant it to. The hills will grow back. The boy's luck will not.",
  },
  frostveil_domain: {
    help: "Queen Leng Shuang inclines her head the width of a snowflake, which, the court whispers, she has never done for anyone.",
    takeover: "The star-readers' tables are rewritten in your hand, and the Queen, reading them, finds she does not object.",
    destroy: "The altar that fed the destined consort lies broken, and the Frostveil court learns that silence can be a verdict.",
  },
  ashen_blade_wastes: {
    help: "The war-god's soldiers march home with their wages and their lives, and War-Queen Feng Ling drinks to the villain who sent them.",
    takeover: "Feng Ling looks at the legion you won without a battle and laughs like war drums. “Finally, a general who cheats better than me.”",
    destroy: "The legion's forges are cold and its banners empty. The Wastes remember the war-god's fall as the day the ash rose.",
  },
  velvet_abyss_citadel: {
    help: "Empress Ye Mo, twelve centuries bored, is genuinely surprised by your mercy, and decides she likes being surprised.",
    takeover: "The coup is yours, the throne is hers, and the Velvet Abyss understands that both of you are in on the joke.",
    destroy: "The altars Cardinal Yin built for his hero are dust, and the demon blood he grew for nineteen years runs cold.",
  },
  immortal_citadel: {
    help: "Empress Hua Qing receives you as an equal, which in three thousand years she has done exactly twice.",
    takeover: "You take the Tribunal's seal with ink still wet on its last verdict, and Hua Qing, who waited three thousand years, approves.",
    destroy: "The Tribunal's treasury burns and its ledgers with it. Every hero it ever planted feels the draught, as you meant them to.",
  },
  starfall_celestial_court: {
    help: "Saintess Xing Lan closes the last chart and admits, startled, that she did not read this ending anywhere.",
    takeover: "Two readers, one Court: Xing Lan writes your name beside hers in the margins, in a hand only you two can read.",
    destroy: "The astrolabes are broken and the charts dark. Heng's mandate ends tonight, as you promised yourself it would.",
  },
  crimson_eclipse_abyss: {
    help: "Matriarch Chi Yue watches you free what you could have devoured and calls you a fool, fondly, which from her is a blessing.",
    takeover: "Chi Yue sees the Echo Legion kneel to you, unwritten, and laughs until the torn sky shakes. “I want to see how this ends.”",
    destroy: "The Eclipse's blood-core is yours, and every immortal court hears it. Chi Yue, for once, is impressed.",
  },
};
