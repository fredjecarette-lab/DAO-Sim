import type { SeasonWriting } from "./types";

/** Ling Xiao’s seasons (the marshal of the Cloud Legions at Cloudpeak: drills, Go, moon-sage, men who come home). */
export const SEASONS_LINGXIAO: SeasonWriting = {
  id: "lingxiao",
  turn: {
    winter: `*Ling Xiao is in the arena before dawn, sweeping snow off the drill floor himself, in exact lines.* “Sect Master. Winter. In the Legions we stood down for it; the clouds freeze and nothing can march.” *He racks the broom.* “I’ve never known what to do with a season without a campaign. I’m told people sit by fires. I’d like to try it, if you’d show me how.”`,
    spring: `“Sect Master. Report: the moon-sage by the barracks has survived the frost.” *He stands over the little bed with his hands behind his back, as if inspecting a regiment of three.* “I built it a frame. It has put out four leaves.” *A pause.* “My mother’s courtyard looked like this every spring. I hadn’t thought of it in a century. Walk the ridge with me? It’s out up there too.”`,
    summer: `*He has taken off his armour, which for Ling Xiao is like anyone else taking off their skin, and sits in his shirtsleeves under the plum tree with a Go board.* “Summer campaigns are the worst. Heat in the plates, flies in the wounds.” *He sets out a black stone.* “This one I intend to spend losing to you. Slowly. Sit down, Sect Master.”`,
    autumn: `“Autumn was muster season in the Upper Realm. The Tribunal counted every legion man by man and sent home whoever it found wanting.” *He watches the disciples sparring as leaves blow across the arena sand.* “I’ve counted ours. Nobody wanting.” *A rare, faint smile.* “I counted you twice, Sect Master. Regulation. You’re still here.”`,
  },
  outfits: {
    winter2: `A long quilted campaign coat of midnight navy with gold frogging and a high collar, starsteel halberd on his shoulder, sweeping snow in the Celestial Martial Arena at dawn.`,
    spring: `A plain off-duty robe of slate blue with the sleeves tied back, kneeling by a framed bed of blue moon-sage beside the barracks, a trowel in his hand.`,
    spring2: `An oiled navy rain cape over light starsteel lamellar, hood down, rain beading on his shoulders, walking point on a misty ridge path with his halberd.`,
    summer2: `A sleeveless training tunic of dark blue cotton, forearms bound in white cloth, barefoot on sunlit arena sand at first light, halberd planted beside him.`,
    autumn: `A dark navy hunting robe with gold-thread borders and a plain leather belt, seated at a Go board under a gold ginkgo, leaves fallen among the stones.`,
    autumn2: `Full Cloud Legion dress armour of starsteel and gold with a navy cloak, helmet under his arm, beneath the harvest moon and a scorched legion banner.`,
  },
  festival: {
    title: "The Homecoming Lanterns",
    painting: `Ling Xiao and the Sovereign on the wall of the Celestial Martial Arena at night beneath a scorched legion banner, letting plain paper lanterns rise; below, rows of off-duty soldiers and disciples light theirs in neat lines. Navy, gold and starsteel silver.`,
    pages: [
      `*The Celestial Martial Arena has never been so orderly.* *Paper lanterns stand along the top of its wall in rows, each exactly a pace from the next, and below on the sand the disciples and the old soldiers who came down from the clouds with Ling Xiao are lining up by height without being told.* *The marshal walks the wall in plain dark robes, straightening a lantern here and there by a hair’s breadth.* “The Homecoming,” *he says.* “A Cloud Legion custom. After every campaign we lit one lantern on the cloud-walls for every soldier who came home, and the marshal lit the first.” *He stops beside you under the scorched banner.* “I did it a hundred and fifty times, Sect Master. I thought you should see it done properly. Once.”`,
      `*You count the lanterns, as he wants you to. There are far more than there are people on the sand.* *He notices you noticing.* “Regulation was one lantern for each man who came home. Those who didn’t got nothing. A dark space on the wall, and the next campaign.” *His hands are clasped behind his back, very correctly.* “I never lit one for anyone who didn’t come home. I never asked why not.” *He looks along the rows.* “I’ve amended the custom. The ones on the left are for the living. The ones on the right are for everyone I never lit one for.” *A pause.* “The first on the right is for Riverbend.” *A sprig of blue moon-sage is tied to its frame.* “I lit that one before you came. Better without a witness.”`,
      `*At the second watch his two grey sergeants bring up a brass taper and present it to him with a stamp of their heels.* *He takes it, and turns, and holds it out to you.* “The first lantern is lit by the commander. You’re the commander.” *You light it. The paper glows gold, and the sergeants bark, and down the whole length of the wall the lanterns are lit one by one in perfect sequence, left and right.* *When the last is burning he gives the order, quietly, the way he once gave orders to ten thousand men, and they go up together into the mountain night over Cloudpeak, two great rows of light that slowly lose their order on the wind.* *Ling Xiao stands at attention until they are stars. Then, very slowly, he lets his shoulders go.*`,
    ],
    ask: `“Sect Master. In the Legions nobody asked the marshal what he wished for. I’m asking. What did you send up?”`,
    wishes: [
      {
        label: "That every disciple of Cloudpeak comes home",
        reply: `*He nods once, as at a sound order.* “A commander’s wish. The right one.” *He looks down at the disciples on the sand, still watching the sky with their mouths open.* “Then I’ll drill them for it. Harder.” *He stands at ease.* “Also, the sergeants have reminded me that the Legion’s war chest came down from the clouds with us, and the Tribunal never audited it. It’s yours, Sect Master. I should like it spent on bringing people home.”`,
      },
      {
        label: "To know why, before I strike",
        reply: `*He is silent long enough that a lantern drifts out of sight.* “My father taught me that a marshal who asks why is a marshal who hesitates.” *He turns the brass taper over in his hands.* “He was wrong. A marshal who asks why strikes once, and strikes the right thing.” *He looks at you.* “You already ask it, Sect Master. It’s why I’m here. Keep asking. When you forget, I’ll ask it for you, to your face. That was always the bargain.”`,
      },
      {
        label: "That Ling Xiao rests, and doesn’t report it",
        reply: `*He opens his mouth, closes it, and regards you with deep suspicion.* “That isn’t a wish, Sect Master. That’s an order disguised as one.” *You do not deny it.* *He looks up at the lanterns for a commander’s pause.* “I’m not equipped for it.” *Then, quietly:* “I’ll try. One day this winter. I’ll sit somewhere and do nothing, and I won’t write a word of it down.” *A faint, rare smile.* “You’ll have to take my word that I did. That will be new for both of us.”`,
      },
    ],
    close: `*When the sky is empty and the disciples have gone to bed, he hands you one lantern that was never lit: plain legion paper on a starsteel frame, a single white Go stone hanging as its weight.* “Regulation,” *he says.* “Every man keeps one unlit, for the day he comes home.” *He presses it into your hands.* “I don’t need mine any more, Sect Master. I’m home.”`,
    keepsake: {
      name: "Ling Xiao’s Homecoming Lantern",
      desc: `A Cloud Legion lantern of plain paper on a slender starsteel frame, never lit, weighted with one white Go stone. Every legion man keeps one for the day he comes home. Ling Xiao gave you his.`,
      icon: `A small square paper lantern on a slender starsteel frame, unlit, a single white Go stone hanging as its weight, a navy tassel.`,
    },
  },
};
