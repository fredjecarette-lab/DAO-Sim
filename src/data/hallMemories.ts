// What each hall was in the first life, remembered the moment it is restored (review: restoring a hall paid
// off only as a log line). Shown once per hall as a moment (components/shell/MomentDialog.tsx).

export interface HallMemory {
  title: string;
  text: string;
}

export const HALL_MEMORIES: Record<string, HallMemory> = {
  spirit_vein: {
    title: "The Vein Remembers Its Keeper",
    text: "As the last stone settles, the vein beneath the pavilion pulses once, warm, like a dog that knows a step on the stair. Ten thousand years ago you sat here every dawn and listened to the mountain breathe. It seems the mountain listened back.",
  },
  herb_terrace: {
    title: "Rows Someone Planted Straight",
    text: "Under the weeds, the old terrace walls are still straight. You remember the outer disciple who built them, a stubborn boy who measured every row with a string and argued with the head gardener about sunlight. You never learned what became of him. The herbs grow where he said they would.",
  },
  alchemy_hall: {
    title: "The Cauldron That Cracked",
    text: "In the ash of the old furnace you find a cauldron lid with a crack across it, mended with gold. It was the first pill you ever ruined, and your teacher had it mended rather than thrown away. “Keep the mistake,” he said. “It's cheaper than making it twice.”",
  },
  scripture_tower: {
    title: "A Margin in Your Own Hand",
    text: "One shelf survived the fire. On it, a single scripture with notes in the margin, small and impatient, in your own handwriting: “Wrong. Try it the other way.” Someone tried it the other way. The tower is quiet, as if it is waiting to see whether you still argue with books.",
  },
  martial_arena: {
    title: "The Scar in the Arena Floor",
    text: "A long gouge runs across the arena's stone, too straight for an accident. You made it, the day a disciple asked how far a sword's intent could reach and you showed him. He was very quiet for a week. Then he was the best in the sect.",
  },
  jade_pavilion: {
    title: "Two Cups on the Windowsill",
    text: "The pavilion's windows open onto the same view they always did: peaks, cloud, one lonely pine. On the sill, under centuries of dust, two tea cups still sit side by side. You cannot remember whose the second one was. You are almost certain that is the Script's doing.",
  },
  shadow_hall: {
    title: "The Ledger Nobody Burned",
    text: "Behind a false wall the old spymasters' ledger waits, every page in a cipher you invented on a bored afternoon. The last entry, the night Cloudpeak burned, is a single line: “They are coming from inside.” Nobody read it in time. Somebody will read everything in time, now.",
  },
  grand_gate: {
    title: "The Lanterns Are Lit Again",
    text: "When the gate stands again, the valley sees it from below: lanterns on the posts, the old banner, a road swept clean. Merchants who have climbed past the ruins for a hundred years stop to stare. By evening someone has left a basket of peaches on the threshold, with no name.",
  },
  artifact_forge: {
    title: "The Anvil's First Note",
    text: "The first hammer-fall on the restored anvil rings out over the mountain, a clear bright note you have not heard in ten thousand years. The old smith used to say a good anvil sings the name of its first sword. This one sings something close to yours.",
  },
  talisman_pavilion: {
    title: "Ink That Never Dried",
    text: "On the scribes' long table a brush lies across an inkstone, and the ink in the well is still wet. No one can explain it. You remember the talisman you were writing the night of the fire, and that you never finished the last stroke. You finish it now. The ink dries.",
  },
  spirit_kitchen: {
    title: "The Smell of Rice on the Morning Bell",
    text: "Smoke rises from the kitchen chimney for the first time in ten thousand years, and by some trick of the wind the whole mountain smells of steamed rice and ginger. For one moment you are young, late for the morning bell, stealing a bun on the way past. The koi in the pond have opinions about this.",
  },
};
