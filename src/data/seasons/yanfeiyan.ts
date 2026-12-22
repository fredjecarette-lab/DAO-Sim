import type { SeasonWriting } from "./types";

/** Yan Feiyan’s seasons. */
export const SEASONS_YANFEIYAN: SeasonWriting = {
  id: "yanfeiyan",
  turn: {
    winter: `*He’s on the wall at first light, counting the granary carts in through the snow, lips moving.* “Winter, My Lord. Everyone’s counting, and for once the count’s right.” *He blows on his hands.* “Ten years I spent dreading this season. Hard habit to break, checking.” *A hoarse laugh.* “Noted. Carry on.” *Then, as you turn to go:* “Have you eaten? Go and eat.”`,
    spring: `*He has his boots off and his trousers rolled, standing in a newly turned field below the Gate, scowling at the furrows.* “Spring, My Lord. Grew up behind a plough. Haven’t held one since I was fifteen.” *He grips the handles like a spear shaft.* “My father would say the third row’s crooked.” *A pause.* “It is. Don’t tell the legion.”`,
    summer: `“Hot one, My Lord.” *He sits in the shade of the barracks with his helmet off, mopping his scalp and watching recruits drill in the sun.* “Water rations doubled in summer. That was the rule at the Gate. Never enough water to double.” *He nods at the well.* “Here there’s a well. I drink from it every hour, just to see it’s still there.”`,
    autumn: `*He’s in the granary with a lantern, running his hand along the full sacks, lips moving.* “Harvest’s in, My Lord. Full to the rafters.” *He clears his throat hard.* “First frost’s coming. I’ll be on the wall at dawn, watching the south road. Old habit.” *A rough half-smile.* “Come up, if you like. Bring a bun. Nobody’s late any more.”`,
  },
  outfits: {
    winter2:
      "A quilted crimson wool coat over worn armour and a fur hat with ear-flaps, a ration ledger under his arm, inspecting snowy grain carts on a wall at dawn.",
    spring:
      "A plain undyed farmer’s tunic and rolled trousers with a crimson sash, barefoot behind a wooden plough in a new-turned field below the mountain gate.",
    spring2:
      "A crimson oiled rain cloak over a grey quilted jacket and a wide straw hat, leading a muddy line of legion recruits up a rain-washed mountain stair.",
    summer2:
      "A sleeveless grey drill shirt and crimson trousers, a wet towel round his neck, helmet in hand, drinking from a well bucket in a sun-blasted barracks yard.",
    autumn:
      "A dark crimson officer’s robe with a black leather belt, a bent iron spoon tucked in it, carrying grain sacks into a lantern-lit granary at harvest.",
    autumn2:
      "A heavy grey wool greatcoat with a crimson collar and an old dented helmet, standing alone on a frosted wall at dawn, watching an empty road.",
  },
  festival: {
    title: "Lanterns for the South Road",
    painting:
      "Night at the Qingyun Border Market on Frostveil’s edge: Yan Feiyan in worn crimson armour plants a spear hung with a lantern beside a road of lanterns running south; the Sovereign holds the next, a steaming noodle stall behind.",
    pages: [
      `*He doesn’t want the sect’s festival. He says so plainly, with an apology, and takes you north instead, to the Qingyun Border Market on the edge of Frostveil, where the eight hundred once camped.* *It’s a poor market: forty stalls in the lee of a hill, felt tents, a wind that tastes of ice.* *At its heart a fat man in an apron is ladling noodles under a crimson lantern, and when he sees Yan Feiyan he drops the ladle, wipes his hands and whistles three falling notes on a tin pipe.* *Half the market turns to look.* *Yan Feiyan stands a little straighter.* “Fatty Gou. Mess call. Still the worst piper in the north.” *They embrace like two men trying to crack each other’s ribs.*`,
      `*Fatty Gou feeds you both before you can argue, huge bowls of mutton noodles, and stands over you until you’ve finished. Yan Feiyan scrapes his bowl clean and pockets the last bun.* *Then, when the stars are out, he shoulders a bundle of old spears from behind the stall.* “Legion custom, My Lord. Older than me. Sergeant Qiao taught it.” *He walks you to the south road, where it leaves the market and runs off pale into the dark.* “Carts always came up from the south. So on Lantern Night we plant lights down the road. Spear in the ground, lantern on the spear, one every hundred paces.” *He drives the first spear into the frozen verge.* “So the carts can find us in the dark.”`,
      `*You plant them together, a hundred paces apart, him counting under his breath.* *Behind you the market folk come out with lanterns of their own, children with candles in paper cups, Fatty Gou with a whole tray of them, and the line runs on further than the two of you could have planted alone.* *Yan Feiyan stops at the twentieth spear and looks back.* *A road of small lights runs from his boots all the way to the market, gold and crimson, bending with the hill.* “At the Gate we lit them every night of the nineteen,” *he says.* “Carts never came. Lit them anyway. Men need something to look at that isn’t the man beside them going thin.” *He lights the last lantern from yours.* “Now they’re for whoever’s hungry.”`,
    ],
    ask: "“Old soldiers’ rule, My Lord: last lantern lit, you say what you want brought up the road. Out loud, so the road hears. What’s yours?”",
    wishes: [
      {
        label: "For Cloudpeak: that every cart arrives on time",
        reply: `*He barks a laugh into the wind.* “Every cart. On time.” *He shakes his head.* “Most soldierly wish I ever heard from a lord. Ministers wish for glory. You wish for supply lines.” *He looks down the road of lights.* “I’ll hold you to it. Full granaries, roads kept, every quartermaster honest or hanged.” *His jaw sets.* “Joke. Mostly.” *He claps your shoulder.* “It’s a good wish. A sect that eats is a sect that holds.”`,
      },
      {
        label: "For your Dao: to carry what you sign",
        reply: `*He goes quiet.* *The wind lays the lantern flames sideways and they right themselves.* “To carry what you sign.” *His hand goes, without his thinking, to the place inside his coat where he keeps the list.* “That’s a heavy Dao, My Lord. Most men want one that lets them put things down.” *He looks at you sidelong.* “But it’d make you a lord worth following. One who reads every name before he seals.” *He nods once, sharp as a salute.* “Noted.”`,
      },
      {
        label: "For him: a wish of his own, for once",
        reply: `*He stops dead.* “For me.” *He stands at ease and says nothing, a marshal waiting for the last runner, looking down the road.* “Never had one of those. Somebody wishing for me.” *His ruined voice drops.* “All right. There’s a thing. Someday, when the legion’s grey and fed and doesn’t need me: a field below the Gate. Eight hundred rows. Harvest to whoever’s hungry.” *He clears his throat hard.* “Don’t tell Tie Shan. He’ll want to build a wall round it.”`,
      },
    ],
    close: `*On the way home he rubs the old rope-burn on his wrist, a habit from the Iron Gate, and then he unhooks something from his pack and hands it over without looking: a dented tin field lantern, the old legion kind, its cracked glass mended with wire.* “From the Gate. Lit the south road nineteen nights.” *He clears his throat.* “Light it any night you’re waiting on someone. Noted. Carry on.”`,
    keepsake: {
      name: "Yan Feiyan’s Road Lantern",
      desc: "A dented tin field lantern of the Northern Iron Legion, its cracked glass mended with wire. It lit the south road at the Iron Gate for nineteen nights, waiting for carts that never came.",
      icon: "A dented, battered tin soldier’s lantern with a cracked glass pane mended with wire and a crimson cord on its handle.",
    },
  },
};
