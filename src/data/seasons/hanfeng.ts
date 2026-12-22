import type { SeasonWriting } from "./types";

/** Han Feng’s seasons. */
export const SEASONS_HANFENG: SeasonWriting = {
  id: "hanfeng",
  turn: {
    winter: `“Winter, Sect Master. Legion used to say: keep your feet dry and your gourd full, and the cold takes somebody else.” *He taps the gourd twice.* “Serious bit: nobody stands night watch without a hot meal first. I’ve told the kitchen. Now come have a drink. Heh. That bit’s serious too.”`,
    spring: `“Spring. Mud to the knees, and every pup on the mountain thinks he’s a hero again.” *He grins and scratches his stubble.* “Good. Hero season’s when you drill ’em hardest. Got the outer disciples running the terraces at dawn. Come watch an old man shout, kid. Best entertainment on the mountain.”`,
    summer: `“Summer! Ribs on the spit, sorghum cooling in the river, and nobody fights well in this heat, so nobody fights.” *He sprawls in the arena’s shade with the gourd on his belly.* “Even the guard rested in high summer. Sit down, Sect Master. That’s an order from your elder. Heh.”`,
    autumn: `“Autumn. Sorghum’s red in the fields, and in the legion that meant two things: new wine, and old soldiers getting maudlin.” *He knocks a knuckle on the gourd.* “I’m only doing the first one this year. Mostly. Come taste the new brew, Commander. Tell me it’s terrible. It will be.”`,
  },
  outfits: {
    winter2: `A heavy quilted charcoal jacket lined in dark red, rope belt, crimson gourd slung at his hip, sleeves shoved up, splitting firewood bare-handed in the snow outside the arena.`,
    spring: `A worn dark red tunic with the sleeves tied back, grey trousers tucked into straw sandals, a bamboo staff in hand, drilling disciples on a muddy terrace in spring drizzle.`,
    spring2: `A straw rain cape and wide conical bamboo hat over grey robes, the gourd tucked under the cape, squatting by a wayside shrine on a rainy valley road.`,
    summer2: `Stripped to the waist in loose dark red trousers and a rope belt, scarred torso, turning beast ribs on a spear over a riverside fire at dusk.`,
    autumn: `A faded dark red guardsman’s coat with the broken badge pinned the right way up and a grey sash, among red sorghum fields with a wine jar on his shoulder.`,
    autumn2: `A thick grey wool hunting coat with leather shoulders, a spear and a brace of pheasants over his back, striding a forest track through falling golden leaves.`,
  },
  festival: {
    title: `Lanterns for the Living`,
    painting: `Han Feng in dark red and charcoal with his crimson wine gourd beside the Sovereign on a misty terrace in Azure Mist Valley at night, outside a lantern-hung wine shack, releasing sky lanterns over the terraced paddies below.`,
    pages: [
      `*At the mouth of Azure Mist Valley, where the mist gives out and the Cloudpeak road begins, there is a wine shack with a crooked roof and a better view than any pavilion.* *Han Feng shoulders through its curtain like a man coming home.* “Auntie Pan! Your worst sorghum and your best ribs!” *A tiny old woman throws a ladle at his head. He catches it.* “Twenty years I drank here, Sect Master. Brawled half the valley in that yard. Traded her pickled boar for wine when I hadn’t a coin, which was always.” *Auntie Pan looks you up and down, then at him.* “This the one you won’t shut up about?” *He goes red to the ears.* “Heh. Ribs, Auntie.”`,
      `*Out on the terrace behind the shack the valley falls away in a hundred steps of paddy and mist, and lanterns are already climbing from the lower farms.* *Han Feng sets a stack of paper lanterns on the wall and taps his gourd twice.* “Legion custom. Lantern night, every man hangs a lamp on his spear-tip and plants it outside camp, so the stragglers can find their way in. Lamp on a spear means: come home, we waited.” *He picks one up.* “Twenty years I sent up thirty-one. For the boys at the pass.” *He turns it, and you see a name in his crooked hand: Lu Chen.* “This year I wrote the living ones.”`,
      `*There are a good many. Lu Chen. Bai Ruoxi, misspelt and corrected. Shen Lian, with a small drawing of a liver. A row of outer disciples, one for every pair of gauntlets he ever stitched.* *He lights them one by one from Auntie Pan’s brazier and lets them go, and the valley wind takes them up over the terraces, through the mist, towards the mountain.* “Felt wrong at first. Like cheating the dead.” *He watches them climb.* “Then I thought, the boys would’ve laughed at me. Thirty-one cups for us and none for the pups, Captain? Daft old man.” *He holds out the last lantern, blank, and a taper.* “Yours, Commander.”`,
    ],
    ask: `“Legion rule: say it out loud, so the lantern knows where to go. What’s your wish, Commander?”`,
    wishes: [
      {
        label: `That every Cloudpeak disciple comes home`,
        reply: `*He laughs, short and rough.* “Stealing my wish, Sect Master. That’s low.” *He taps the gourd twice and watches your lantern rise.* “Coming home takes more than luck. Takes full bellies, good boots, gauntlets that fit and a quartermaster who doesn’t skim. Takes coin.” *He jerks his chin at the sect’s lights on the far slope.* “So we’ll make the coin, and I’ll drill the pups till they hate me. Heh. That’s how you keep a wish.”`,
      },
      {
        label: `A Dao strong enough to carry everyone`,
        reply: `“Carry everyone.” *He scratches his stubble and thinks it over properly, which with him takes a while.* “Body tempering’s the same. Pups think it’s for hitting harder. It isn’t. It’s so when the line breaks, you’re the bit that doesn’t.” *He thumps your shoulder with a fist like a falling bell.* “You’ve got the shoulders for it, Commander. Ten thousand years of practice, heh. Just remember the carrying part. Strong men forget it.”`,
      },
      {
        label: `That he counts the living, not only the dead`,
        reply: `*He looks at you the way old soldiers look at new recruits, and then at the road. The gourd stays on his hip, untapped.* *Your lantern goes up past Lu Chen’s and Bai Ruoxi’s and the row of pups, and he watches it all the way into the mist.* “Thirty-one,” *he says at last, rough.* “I’ll always count ’em. Can’t help it.” *He wipes his nose on his sleeve.* “But I reckon there’s room for a longer list on the other side of the ledger. Heh. You’re on it, Commander. Top line.”`,
      },
    ],
    close: `*Auntie Pan brings the ribs at last, and you eat them on the terrace wall while the lanterns climb.* *On the road home he presses something into your hands: a battered tin lantern on a spear hook, its glass cracked.* “Carried it twenty years. Legion issue. Never lit it once.” *He taps the gourd twice.* “Hang it at the gate. So I can find my way in.”`,
    keepsake: {
      name: `Han Feng’s Tin Lantern`,
      desc: `A dented legion-issue tin lantern on an iron spear hook, its glass cracked. He carried it unlit for twenty years. Now it hangs at the gate, so stragglers can find their way in.`,
      icon: `A dented old tin soldier’s lantern on an iron spear hook, cracked glass, a small warm flame inside.`,
    },
  },
};
