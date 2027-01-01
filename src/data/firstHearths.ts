// The First Hearths (Archive › Relics): what the sect was rebuilt on, before the carved stations of today. Their paintings
// (props/craft/<station>) were the crafting scenes' own until January 2027.

export interface FirstHearth {
  /** The picture, props/craft/<art>. */
  art: "cooking" | "alchemy" | "forge" | "scribe";
  /** The hall that took its place; it is told of once that hall stands. */
  hall: string;
  hallName: string;
  title: string;
  subtitle: string;
  stands: string;
  summary: string;
  lore: string;
  marks: string[];
}

export const FIRST_HEARTHS: FirstHearth[] = [
  {
    art: "cooking",
    hall: "spirit_kitchen",
    hallName: "Spirit Kitchen",
    title: "The Brick Stove",
    subtitle: "The first warm meal in ten thousand years",
    stands: "Behind the Spirit Kitchen, under its own small roof",
    summary: "Laid by hand from the bricks of a fallen wall. It leans a little to the left, and so did everything cooked on it.",
    lore:
      "There was no kitchen when you came back to Cloudpeak. There was a wall that had fallen over, and after three days of rain and cold rice you picked up its bricks and built a stove out of them.\n\nIt smoked. The plaster cracked the first winter, and someone patched it with the wrong clay. The wok never sat level, so every dish was burnt on one side and raw on the other, and whoever ate at your table learnt to turn the bowl. When the new stove was carved the cooks asked what to do with the old one, and nobody would be the one to say it should go.\n\nIt is lit once a year, on the day of that first meal. The rice still burns on the left.",
    marks: ["Bricks from the old east wall", "Patched in two colours of clay", "Lit once a year"],
  },
  {
    art: "alchemy",
    hall: "alchemy_hall",
    hallName: "Alchemy Hall",
    title: "The Lidded Cauldron",
    subtitle: "Dug out of the ash, lid and all",
    stands: "In the Alchemy Hall, by the door",
    summary: "An old bronze cauldron found in the ruins with its lid still on. No one has ever learnt what was in it.",
    lore:
      "It lay under the burnt beams of the old hall, on its side, with its lid jammed shut. It took four people to stand it up. When the lid came off at last there was a breath of something sweet, and the cauldron was empty.\n\nYour first pills were made in it. You could not see into it, so you learnt to listen: a low note for a slow fire, a rattle for too much heat, and then a silence that was either a finished pill or the moment to step back. Most alchemists today work at an open brew and watch its colour. The old hands still close their eyes at the end.\n\nOn some evenings a green light shows round the edge of the lid. There is no fire under it then.",
    marks: ["Bronze from before the fire", "Seal script worn almost smooth", "Empty when it was opened"],
  },
  {
    art: "forge",
    hall: "artifact_forge",
    hallName: "Artifact Forge",
    title: "The Fieldstone Forge",
    subtitle: "A ring of stones and a borrowed anvil",
    stands: "Outside the Artifact Forge, where the roof does not reach",
    summary: "Stones from the stream, a stump for a block, and an anvil that was only ever lent.",
    lore:
      "The stones came up from the stream in a basket, one back at a time. The block is the stump of a pine that lightning had already felled. The anvil belonged to a smith in Qingyun, who lent it for a month, came to fetch it, saw the sect gate hanging from one hinge, and went home without a word.\n\nThe first blade made here bent on its first swing. The second bent on its third. The third is still in someone’s belt, and they will not say how ugly it is unless you ask.\n\nThe smith was sent an anvil of cold iron the year the new forge was carved. The letter that came back said the old one had been a gift, and that you might have worked that out.",
    marks: ["Stones from the mountain stream", "A lightning-felled pine", "An anvil never returned"],
  },
  {
    art: "scribe",
    hall: "talisman_pavilion",
    hallName: "Talisman Pavilion",
    title: "The Low Writing Desk",
    subtitle: "The only thing the fire left whole",
    stands: "In the Talisman Pavilion, at the north window",
    summary: "A scholar’s desk that came through the burning of Cloudpeak without a mark, and nobody knows why.",
    lore:
      "Everything round it was ash. The desk stood in the middle of the floor with its brass corners bright, a dry inkstone on it and a brush laid down as if the writer had gone to see who was at the gate.\n\nThe first talismans of the new Cloudpeak were written on it, kneeling, by whoever had the steadiest hand that day. Most of them did nothing. One of them, pasted to the gate for want of anywhere else to put it, kept the rain off for a month.\n\nUnder the top, where no one looks, someone long ago cut a single line, very small: “Write it again, and better.” It is not the Heavenly Script’s hand. You have a fair idea whose it is.",
    marks: ["Brass corners, unburnt", "A line cut in its underside", "Used kneeling"],
  },
];
