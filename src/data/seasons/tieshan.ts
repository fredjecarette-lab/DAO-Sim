import type { SeasonWriting } from "./types";

/** Tie Shan’s seasons. */
export const SEASONS_TIESHAN: SeasonWriting = {
  id: "tieshan",
  turn: {
    winter: `*He knocks twice on the frozen gatepost, listens, and nods.* “Frost gets in the mortar. I’ll be on the wall all week, Sect Master.” *He hands you a steaming bowl without being asked.* “Winter rule from Grey Ford: nobody stands a watch hungry. That includes you. Especially you. Eat, then tell me which wall you want looked at first.”`,
    spring: `“Thaw’s come.” *He is up to his elbows in mud at the foot of the east wall, grinning.* “Ground heaves in spring. Walls shift. Every crack shows.” *He knocks twice on a stone and frowns at it like an old friend who has let him down.* “Good season for honesty. The Redcinder children want to plant beans along the terrace. I said I’d ask. I’m asking.”`,
    summer: `*He has stripped to his undershirt and is stirring a pot over an open fire in the gate courtyard, which in this heat ought to be a crime.* “Summer stew. Lighter. Fewer roots.” *He wipes his brow with a forearm.* “The goats have eaten the Herb Terrace again, Sect Master. Mostly not my fault.” *He hands you the ladle.* “Taste. Then lie to me about the salt.”`,
    autumn: `“Harvest.” *He sets a sack of grain on the gate steps and sits on it.* “Twenty years ago this month the rations didn’t come to Grey Ford.” *He knocks twice on the step.* “Every autumn I count the storehouse. Twice. Then once more.” *A short bark of a laugh.* “Full to the rafters. You did that, Sect Master. Sit a while. It’s a good thing to look at.”`,
  },
  outfits: {
    winter2:
      "A heavy quilted brown coat with iron-studded leather shoulders and a lumpy red wool scarf knitted by Redcinder children, shield on his back, on the snowy gate wall.",
    spring:
      "An undyed hemp shirt with sleeves rolled past scarred forearms and a leather apron, knee-deep in mud, planting beans along the terrace wall with Redcinder children.",
    spring2:
      "An oiled-canvas rain cape over iron scale armour and a wide bamboo hat streaming water, his great shield beside him, standing watch on the gate wall in a spring downpour.",
    summer2:
      "A sleeveless sweat-darkened grey vest and loose linen trousers, burn-scarred arms bare, stirring a huge stew pot over an open fire in the gate courtyard.",
    autumn:
      "A rust-red wool tunic belted with old leather, a grain sack over each shoulder, carrying the harvest up the terraces to the storehouse under turning maples.",
    autumn2:
      "The faded iron-grey dress coat of the Northern Iron Legion with its old shield-captain’s insignia, worn for remembrance, standing bareheaded on the gate at dusk.",
  },
  festival: {
    title: "Redcinder’s Ember Lanterns",
    painting:
      "Night on Cloudpeak’s Grand Mountain Gate: Tie Shan, huge and scarred, his shield against the battlement, releases a big red lantern painted with a clumsy shield beside the Sovereign, Redcinder families sending up ember-red lanterns along the wall.",
    pages: [
      `*The Redcinder families keep the festival on the gate. They have since they came; Tie Shan says it is because the wall is the highest flat place on the mountain, and nobody believes him.* *By dusk the battlement is crowded: smiths and their wives, grandmothers, children in their best, two goats nobody invited. A brazier burns in the gate tower, and Tie Shan stands over it like a man guarding a sickbed.* “Redcinder’s forge fire,” *he says as you come up.* “Never went out. Not in a hundred and forty years. When the beast tide came, the families carried the coals off in clay pots.” *He knocks twice on the brazier’s rim.* “Brought them here. Every lantern tonight gets lit from this.”`,
      `*He has also, inevitably, made stew: a pot large enough to bathe in, set on the wall-walk, with a queue of children and bowls.* *He ladles without looking, one bowl to each, and a second to the smallest.* “Custom’s simple, Sect Master. Each family lights a lantern off the old fire and lets it go from the wall. One for every family that got out.” *He ladles.* “Twenty-six families. Twenty-six lanterns.” *A pause.* “Then they make one more.” *He does not explain. A ring of grinning children has already formed behind him, holding a lantern twice the size of the others, painted with a very bad shield.* *Tie Shan looks at it, and at the sky, and back at you.* “Every year,” *he says heavily.* “I’ve asked them to stop.”`,
      `*They make him light it. He does it with enormous care, his scarred hands steady on the taper, while forty people pretend not to watch.* *Then the families go to the battlement one by one, each with its lantern lit red from the old forge fire, and let them go.* *They rise over the gate in a long line, slow and warm, the colour of coals, and drift out over the dark slopes towards the Ashen Wastes, where Redcinder used to stand.* *Tie Shan holds the big one last, its bad shield glowing.* “Three days I stood in that breach,” *he says quietly, to you and nobody else.* “Never thought about lanterns once. Just the wall.” *He turns it in his hands.* “Strange thing, Sect Master. Being somebody’s lantern.”`,
    ],
    ask: `“Redcinder way, you say what it’s for before it goes. Out loud. Go on, Sect Master. What are we sending up?”`,
    wishes: [
      {
        label: "Full storehouses and every wall standing",
        reply: `*He grunts, deeply satisfied, as at a well-set rivet.* “Good. Practical. Nobody ever went hungry from a wish like that.” *He knocks twice on the battlement.* “Walls first, stores second, or the other way round; I never settled it. Yan Feiyan says stores. He would.” *He lets the lantern go and watches it climb, steady and red.* “That’s a soldier’s wish, Sect Master. Plain. You’d have done all right at Grey Ford.” *A pause.* “Better than all right. You’d have sent the rations.”`,
      },
      {
        label: "Strength enough that no one stands alone",
        reply: `*He is quiet a moment, the lantern warm in his big hands.* “No one alone.” *He nods slowly.* “That’s the thing about a wall, Sect Master. One man can hold a breach three days. I know; I did it.” *He rubs his jaw.* “But he can’t hold it four. The fourth day, he needs somebody beside him.” *He lifts the lantern and lets it rise.* “So you get strong. Strong enough to be the fourth day for everybody.” *He knocks twice on your shoulder.* “I’ll take the left side.”`,
      },
      {
        label: "That Tie Shan grows old and fat behind a wall",
        reply: `*He stares at you, then laughs, one short bark like a door slamming, and then again, helplessly, until the children turn round.* “Old and fat.” *He wipes his eyes.* “Heaven had me down for an arrow at Ashfall, and you’re wishing me a belly and a rocking chair.” *He holds the big lantern up, bad shield and all, and lets it go.* “Done. I’ll hold you to it. Stew every night, and somebody else on the wall.” *Gruffly:* “...Thank you, Sect Master. Nobody ever wished me boring before.”`,
      },
    ],
    close: `*When the last lantern is a red spark over the Wastes, he finds you on the stair with something wrapped in oilcloth.* “Made it in the forge this morning. Don’t make a fuss.” *It is a small iron lantern, its frame hand-hammered, one coal from the old fire banked inside it, still warm.* “Redcinder coal. Never goes out, if you feed it.” *He knocks twice on it.* “Solid.”`,
    keepsake: {
      name: "Tie Shan’s Ember Lantern",
      desc: "A small hand-hammered iron lantern holding one coal from Redcinder’s forge fire, which has not gone out in a hundred and forty years. He knocked on it twice before handing it over. It is solid.",
      icon: "A small hand-hammered black iron lantern with a single glowing red coal inside, soot on its frame.",
    },
  },
};
