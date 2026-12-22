// What each Son of Destiny says in his realm's duel (game/invaderVoice.ts): as the duel opens, when Heaven's luck
// flares at half his health, and as he falls. Shown in a band over the duel stage and written to the battle log.
// In character with docs/STORY_BIBLE.md; {name} is the player.

export interface InvaderLines {
  taunt: string;
  surge: string;
  fall: string;
}

export const INVADER_LINES: Record<string, InvaderLines> = {
  azure_mist_valley: {
    taunt: "Another young master who thinks he can step on me? Elder Mo, watch this.",
    surge: "Elder Mo? Yes… yes, I feel it. Heaven has not finished with me!",
    fall: "The ring’s gone quiet. Elder Mo… why won’t you answer?",
  },
  crimson_lotus_gorge: {
    taunt: "You are blocking my view of the demoness, friend. Step aside before I ruin that face.",
    surge: "Peach blossoms never fail me. Did no one tell you how this story goes?",
    fall: "She was meant to be tamed… so why is she laughing?",
  },
  jade_merchant_city: {
    taunt: "I can see what everything is worth, {name}. You’re worth surprisingly little.",
    surge: "Ha! Even now the treasure finds me. Heaven always pays the trash young master back.",
    fall: "Every lot… I appraised every lot. How did I misjudge you?",
  },
  emerald_bamboo_sanctuary: {
    taunt: "The Alliance calls me the Sanctuary’s saviour. What does anyone call you, villain?",
    surge: "My cauldron drinks the spring and gives back to me. Heaven refines my strength!",
    fall: "The cauldron’s cold. It was always the spring… not me.",
  },
  frostveil_domain: {
    taunt: "The stars wrote my wedding to the Snow Queen. Nowhere do they write your name.",
    surge: "The prophecy holds! Frost answers the destined consort!",
    fall: "The stars said… they promised… she never once looked at me.",
  },
  ashen_blade_wastes: {
    taunt: "I was a god of war ten thousand battles ago. Kneel, and I may remember your name.",
    surge: "I remember now. I remember every war I ever won!",
    fall: "In that life I held a gate… whose gate? Was that life even mine?",
  },
  velvet_abyss_citadel: {
    taunt: "Another demon who sits on a throne he never earned. I will tear both of you down.",
    surge: "My blood burns hotter! Someone up there still wants me to win!",
    fall: "Someone was clearing my path… and now they’ve left me in the dark.",
  },
  immortal_citadel: {
    taunt: "The Tribunal has already passed sentence on you, {name}. I am only here to carry it out.",
    surge: "The Patriarch’s mandate stands! Heaven upholds the Tribunal’s verdict!",
    fall: "The ledgers… you read the ledgers. Then the Tribunal has already fallen.",
  },
  starfall_celestial_court: {
    taunt: "I have charted every star of your fate, villain. Tonight they all set.",
    surge: "The charts turn in my favour! The mandate is written, and it is mine to read!",
    fall: "My oldest chart has a hole in it, where a star went out… Why is it burning again?",
  },
  crimson_eclipse_abyss: {
    taunt: "Villain. Villain. Villain. The Script returns, and we return with it.",
    surge: "We have fallen before. We rise again. Heaven never runs out of heroes.",
    fall: "No more… pages. No more… of us.",
  },
};

/** Said when your gear holds against Heaven's favour (no heal). */
export const FAVOUR_SHRUGGED = "Your gear shrugs off Heaven’s favour";
