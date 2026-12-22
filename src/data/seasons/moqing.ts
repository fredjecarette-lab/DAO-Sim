import type { SeasonWriting } from "./types";

/** Mo Qing’s seasons. */
export const SEASONS_MOQING: SeasonWriting = {
  id: "moqing",
  turn: {
    winter: `“Winter, young master. The longest nights.” *He sits on the ridge in the snow with his teapot, his blindfold frosted white, utterly content.* “Seven hundred winters, still my favourite. More dark, more stars.” *He pours a second cup without asking and holds it out exactly where your hand will be.* “The tea is hot. The sky is generous. Sit with an old man and tell him what it looks like.”`,
    spring: `*He taps a slow, cheerful rhythm on the astrolabe.* “Spring, young master. The Weaver rises at dusk again. When I was a boy, the Starfall Court called this the season for reading marriages and harvests.” *A wry smile under the blindfold.* “I read neither. I read anomalies. You are still the best one. Come and be looked at; the sky is a little dull without you.”`,
    summer: `“Short nights.” *He sounds personally aggrieved.* “Three hours of proper dark, if Heaven is feeling charitable, and the fireflies insist on pretending to be stars.” *He taps a fast, irritable rhythm, then laughs at himself.* “Forgive me, young master. Summer makes oracles cranky. Bring the cold tea. We’ll sit up and catch every one of those three hours together.”`,
    autumn: `“Autumn, young master. The clearest skies of the year.” *He lifts his blindfolded face to the wind, smelling woodsmoke.* “My master said autumn is when the sky stops pretending. Every star sharp as a needle.” *He pats the second cushion.* “Seven hundred years and I still believe him. He also invented a constellation, so weigh it accordingly.”`,
  },
  outfits: {
    winter2:
      "A thick quilted indigo robe stitched with silver constellations, a grey wool hood over his black silk blindfold, mittened hands round a teapot on the snowy ridge.",
    spring:
      "A light faded-blue scholar’s robe with a willow-green sash and star embroidery at the hem, his astrolabe under one arm, among plum blossom on the ridge path.",
    spring2:
      "A straw rain cape over his star-embroidered robe and a wide oiled-paper umbrella, blindfolded, standing on the wet star-platform with his face tilted, listening to the rain.",
    summer2:
      "A loose undyed linen robe, sleeves tied back, barefoot in the long grass of the ridge at night with a palm-leaf fan, fireflies drifting around him.",
    autumn:
      "A russet and deep-blue layered robe with a starred hem and a smoke-grey shawl, walking the ridge among falling red leaves with his battered brass astrolabe.",
    autumn2:
      "Formal black oracle’s robes of the Starfall Court stitched with gold stars and a tall court cap, black silk blindfold, conducting an autumn star-rite under a clear sky.",
  },
  festival: {
    title: "The Blind Night",
    painting:
      "Night on Cloudpeak’s highest ridge at a small lampless star-platform: blindfolded Mo Qing in faded star-embroidered robes, astrolabe and teapot beside him, releases a paper lantern with the Sovereign as lanterns fill the starry sky.",
    pages: [
      `*The ridge has no lamps. It never has; he will not allow them.* *Tonight it is the only dark place on the mountain. Below you every terrace of Cloudpeak glows with lanterns, and the sound of the festival comes up thin and happy on the wind.* *Mo Qing sits on his cushion at the edge of the star-platform with his teapot and his astrolabe, his blindfolded face turned up to a sky he cannot see.* “Ah, young master. You came up.” *He pours for you first, exactly as he always does.* “Every oracle in the Starfall Court hates this night. Do you know why?” *His two fingers tap a quick, delighted rhythm on the astrolabe’s rim.* “Because they cannot read a thing.”`,
      `“Count them, young master. The lanterns rising from every town under Heaven. Ten thousand false stars.” *He sips his tea.* “On festival night the sky is so crowded with paper and candle that no chart holds. The Weaver is lost among some village’s lanterns. The Ox has a dozen new stars, all of them drifting.” *He chuckles.* “The Court calls it the Blind Night. Bad for prophecy. The elders shut the observatory and go to bed sulking.” *His face turns towards you, full of mischief.* “When I was a student I climbed the tallest tower and released my own lantern from the top, right beside the Emperor Star, just to make it worse.” *A long, contented sigh.* “For one night a year, nobody’s fate was certain. I loved it.”`,
      `*He brings out two paper lanterns from under his cushion, ordinary ones from the festival stalls below, and a tinderbox.* “I have not released one since I tied the blindfold. It seemed unfair, adding to a sky I would not look at.” *He holds the tinderbox out to you.* “But tonight, I think, I should like to make the Court’s elders very cross again.” *You light both lanterns. He holds his in his lap a moment, feeling the warmth on his palms.* “Describe it to me as it goes, young master. Where it rises. Which stars it hides.” *His fingers tap a slow, steady rhythm.* “For seven hundred years I told the stars what they meant. Tonight I would like to hear one lie to me, in your voice.”`,
    ],
    ask: `“Before we let them go, the old custom: a wish for the Blind Night, when Heaven cannot read it. What shall we hide among the stars, young master?”`,
    wishes: [
      {
        label: "That Cloudpeak’s future stays unwritten",
        reply: `*His fingers stop tapping, then begin again, slow and approving.* “Unwritten.” *He lets his lantern rise beside yours.* “Seven hundred years I read the futures of sects, young master. They were always written. Rise, glory, rot, Correction.” *He tilts his head, listening to the festival far below.* “Cloudpeak’s stars are a mess. I have been meaning to tell you. Nothing lines up. Nothing behaves.” *A soft, delighted laugh.* “It is the most beautiful sky I have ever read. I should like it to stay a mess.”`,
      },
      {
        label: "To see further than the stars were drawn",
        reply: `*He tilts his head, listening to some sky only he can hear, his blindfolded face turned upwards.* “Further than they were drawn.” *His voice is very gentle.* “I saw the last page once, young master, long ago, and it frightened me into the dark.” *He finds your shoulder with unerring fingers and rests his hand there.* “You will see further than that page. I have suspected it since the night your star rose over these ruins.” *He lets his hand fall.* “Go on past it. Then come back and tell an old man what was there.”`,
      },
      {
        label: "That he finds a sky worth looking at",
        reply: `*He laughs softly and touches the black silk over his eyes.* “Ah. You want me to look.” *He turns the lantern in his hands, feeling its warmth.* “I have been afraid of the sky for two hundred years, young master. Old men are stubborn about their fears. We polish them like heirlooms.” *A pause.* “But the sky over this ridge has been very interesting lately.” *He lets the lantern go.* “Not tonight. Tonight I would like you to tell me. One day, perhaps, I will tell you.”`,
      },
    ],
    close: `*You describe the lanterns until the last of them have drifted out of sight: which star each one hid, which constellation each one ruined. He laughs at every one.* *As you rise to go, he presses something into your hand: a small brass disc, warm from his sleeve.* “A star-finder. Students use them. I have set it to nothing in particular.” *He smiles.* “Tonight, that is the point.”`,
    keepsake: {
      name: "Mo Qing’s Blind-Night Star-Finder",
      desc: "A palm-sized brass disc of star rings from the Starfall Court, worn smooth by seven centuries of tapping fingers. He set it to no star at all on the night he gave it, and says it is still correct.",
      icon: "A small worn brass star-finder disc with engraved concentric rings and tiny star marks, a faint gold glow.",
    },
  },
};
