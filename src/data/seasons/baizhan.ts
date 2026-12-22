import type { SeasonWriting } from "./types";

/** Bai Zhan’s seasons. */
export const SEASONS_BAIZHAN: SeasonWriting = {
  id: "baizhan",
  turn: {
    winter: `*Nod.* “Snow on the passes. Caravans stop.” *He rubs his bad knee without seeming to notice he does it.* “Leg says it’ll be a long one.” *A pause.* “Horses blanketed. Linyu’s braziers filled. Yours too.” *Another nod.* “Winter’s for mending tack and staying put.” *He looks round at the Gate, the lit windows, the smoke from the kitchens.* “Good winter to have somewhere to stay put.”`,
    spring: `“Thaw. Roads go to mud for a month, then open.” *He wets a finger and tests the wind.* “First convoy out in ten days. I always ride the first one myself. See what the winter broke.” *Nod.* “Bridges, mostly. Sometimes men.” *He shoulders his spear.* “Come, if you like. Road’s better with company.”`,
    summer: `“Hot.” *He hands you a full water gourd without being asked.* “On the dry stretch, water’s worth more than silver. Rule of the road: drink before you’re thirsty.” *Nod.* “Ke used to drink his all by noon. Every summer. Had to share mine.” *A short breath through the nose that might be a laugh.* “Drink.”`,
    autumn: `“Last convoys before the snow. Harvest roads. Busy.” *He is polishing the spearhead, counting nicks under his breath.* “Autumn’s when bandits get hungry.” *Nod.* “Also when the persimmons are good at the Fourth Pass inn. Brought you a sack.” *He sets it down by your feet, as if it might embarrass him.* “Ripe. Eat them soft.”`,
  },
  outfits: {
    winter2: `A quilted rust-red cavalry coat with leather bracers and a grey wool scarf, his gilded spear propped beside him; mending harness by a stable brazier at a snowbound waystation.`,
    spring: `A brown escort’s tunic over bronze-studded leather, sleeves tied back, a straw rain cape on his shoulders; leading a packhorse up a muddy thawing pass beneath blossoming trees.`,
    spring2: `His one good robe of dark red with a bronze belt, hair neatly tied, standing a little stiffly at a blossom-viewing on the Cloudpeak terraces, for once without his spear.`,
    summer2: `A sleeveless leather jerkin over scarred bare arms, a wide bamboo hat and a sand scarf, water gourds on his belt, gilded spear in hand on a sun-bleached caravan road.`,
    autumn: `A russet wool travelling coat with bronze clasps, hood down, gilded spear resting on a wagon’s tailboard; a harvest convoy winding along a maple-red mountain road.`,
    autumn2: `Light lamellar of dark bronze over a rust-red tunic, a red tassel on his spear, on night watch by a campfire under an autumn moon, fallen leaves at his boots.`,
  },
  festival: {
    title: "Lanterns on the Caravan Road",
    painting: `Night on the western caravan road outside the Jade Metropolis: Bai Zhan in rust-red, gilded spear on his back, and the Sovereign hang dented tin lanterns on a weathered stone mile-post, a line of small lights along the dark road behind.`,
    pages: [
      `*The Metropolis on lantern night is all drums, dragons and crowds, and Bai Zhan leads you straight out of it.* *Out through the West Gate, past the last inn and the last stable, onto the old caravan road, with a sack over his shoulder that clinks at every step.* “Too many people in there. Too many dragons.” *Nod.* “This is better.” *A mile out, at the first stone post of the road, a dozen people are already waiting in the dark: grey drivers, two scarred escort men, an old woman with a mule.* *They nod to him. He nods back. That is the whole of the greeting.* *Nobody here bows to you, and nobody needs to.*`,
      `*He sets the sack down by the mile-post and takes out lanterns: not paper but tin, small and dented, with horn panes.* “Paper burns in the wind,” *he says.* “These last.” *Around you the drivers are doing the same, hooking their lanterns on the old iron nails driven into the stone.* “Road custom. One for every man who didn’t come home up the road.” *Nod at the post.* “So they can find the way back.” *He scratches a mark on each lantern’s lid with his knife before he hangs it: not a name, a road-sign, the kind drivers leave on rocks.* “Names are for scribes. Drivers read these.” *He hangs seven. He knows every mark.*`,
      `*There is one lantern left in the sack. He holds it while a driver’s mule finishes a whole mouthful of thistle.* “Ke didn’t die on a road,” *he says at last.* “Died at a wall. Up north.” *He turns it over in his big hands.* “Never came back up the road, though. Same thing.” *He reaches up and hangs it on the highest nail, and lights it, and stands there with his hand on the cold stone.* *Then the drivers sit down in the dust of the road and pass a wine gourd, and each says one thing about each light. Bai Zhan says one word per man.* “Brave.” “Loud.” “Owed me money.” *A grey driver laughs.* *When the gourd comes round again, he hands you a plain paper lantern.* “Living send one up. For the road ahead.”`,
    ],
    ask: `*Nod at the paper lantern in your hands.* “Road ahead’s dark. What do you want it to light?”`,
    wishes: [
      {
        label: "Safe roads for every Cloudpeak caravan",
        reply: `*Nod. Slow.* “Good wish. Practical.” *He watches your lantern rise over the mile-post.* “Fewer tin ones on this stone next year. That’s the whole job.” *He shifts his spear on his back.* “I’ll ride the first convoy. Check the bridges. Have a word with the passes.” *A pause.* “Bandits know the banner now. They get out of the way. Goods come in whole.” *Almost a smile.* “Linyu likes that. Says it’s good for business.”`,
      },
      {
        label: "A road no one has walked before",
        reply: `*He looks at you the way he looks down a road: for what’s coming, the lantern light on his face.* “Hard road. No ruts to follow.” *Nod.* “Most men want the worn one. Easier on the wheels.” *He watches the lantern climb out over the dark plain.* “You walk like a man who’s been down it already, though. Knows where the holes are.” *He doesn’t ask how.* “Whatever road it is, I’ll ride point. Spear’s good for holes.”`,
      },
      {
        label: "That he never hangs a lantern here for you",
        reply: `*He takes his time, as roads do. The tin lanterns tick as they cool.* “Can’t promise that. Road doesn’t let a man promise that.” *Nod at the highest nail.* “Ke promised me that. Before the Iron Gate.” *He looks back at you.* “Can promise this. If I don’t come home, I’ll have gone down doing it right.” *A pause.* “Same for you. Don’t make me hang one. Wouldn’t know what mark to scratch.”`,
      },
    ],
    close: `*The paper lanterns rise and go; the tin ones stay burning on the mile-post for whoever is still out on the road.* *On the walk back he takes one last small lantern from the sack, scratches a mark on its lid, and hands it over.* *Nod.* “Every driver carries one. Light it if you’re lost.” *A pause.* “Someone’ll come.”`,
    keepsake: {
      name: "Bai Zhan’s Road Lantern",
      desc: `A small dented tin lantern with horn panes, the kind caravan drivers carry. He scratched a road-sign on its lid with his knife. Light it if you are lost: someone will come.`,
      icon: `A small dented tin caravan lantern with yellowed horn panes and a wire handle, a road-sign scratched on its lid.`,
    },
  },
};
