// The journey to a sovereign's realm when you go to her from the Realms tab (components/world/RealmHall.tsx, `journey`):
// her escort carries you there at once, and one of these lines plays over her realm's painting on the way.

export const REALM_JOURNEYS: Record<string, string[]> = {
  azure_mist_valley: [
    "Her white cranes meet you at the Mountain Gate and carry you down through the mist, until the valley opens like a held breath.",
    "A path of cloud unrolls from your gate to her valley; it smells of rain and plum blossom all the way.",
    "The mist thins into a stair of white stone over the lotus springs. Halfway down, a paper crane lands on your sleeve with a single line in her hand: ‘Mind the third step.’",
    "Valley children run alongside the cranes shouting the news from terrace to terrace, so that by the time you land at the Lotus Pavilion every bell in Azure Mist is ringing, and one window is already open.",
  ],
  crimson_lotus_gorge: [
    "A palanquin of red lacquer is waiting, its bearers silent. The gorge swallows the sun, and the lotuses light the way.",
    "Petals of fire drift ahead of you through the gorge’s heat, over lotus pools that burn without smoke.",
    "Her bearers take the cliff road at a run, red silk streaming. Somewhere below, the hot springs hiss, and every demon on the gorge walls finds somewhere else to look.",
    "The red mist parts on the river and a lotus barge glides out to meet you, a cup of warm wine already poured and a hairpin left beside it, as if someone has only just got up.",
  ],
  jade_merchant_city: [
    "Her own barge takes you upriver, flags of the Jade Throne snapping, while the city’s bells count your arrival.",
    "A courier’s jade token opens every toll gate on the road; by the last one, the whole market knows you are coming.",
    "Her carriage meets you at the city wall with the blinds drawn and a ledger on the seat, open at a page headed with your name. Every line of it is in her hand, and every sum is in your favour.",
    "The harbour criers have the news before your boat docks, and the price of silk rises a tenth on the strength of your arriving. Somewhere up in the spire, someone has already sold that rumour twice.",
  ],
  emerald_bamboo_sanctuary: [
    "The bamboo bends aside for you, stem after stem, as if the sanctuary itself had been told to let you in.",
    "A novice with a lantern leads you through green dusk, along paths that were not there a moment ago.",
    "Steam drifts through the groves from the springs ahead, smelling of ginger and plum. A tea tray waits on a stone by the path, two cups set out and one of them already warm.",
    "A flute somewhere in the groves leads you the last li, a little tune that turns a corner every time the bamboo does. It stops at the pavilion steps, where somebody has swept them twice.",
  ],
  frostveil_domain: [
    "A sled of starlit ice carries you over the glacier; the cold bows, and the shattered stars hang low to watch.",
    "Frost writes your name on the air ahead of you, and every gate of Frostveil opens before you reach it.",
    "At the North Pass the starsteel bells ring twice for you, as they ring for no one else. The Snow Guard at the gate do not salute. They stand aside, which in Frostveil is more.",
    "The Star Horn sounds across the glacier as you cross it, though no star is falling. By the time you reach the citadel, the court has worked out what it means and is pretending it hasn’t.",
  ],
  ashen_blade_wastes: [
    "Her outriders find you at the edge of the ash and ride either side of you, blades drawn, all the way to her banners.",
    "War drums answer your sword-light across the wastes; by the time you land, the whole camp is standing.",
    "The ash-wind drops at the border stone, as if told to. A lone rider waits there with a spare horse and a wineskin, and will not say who sent her, though the wineskin has a phoenix burnt into it.",
    "The Long Kitchens see your dust from ten li off. By the time you ride in under the banners, Auntie Rong has a bowl out, and the War-Queen is pretending she was passing.",
  ],
  velvet_abyss_citadel: [
    "A carriage of black velvet descends without a sound and lets you out where the abyss keeps its lamps.",
    "Shadows take your hand at the rim of the abyss and lead you down, gently, as if you were expected.",
    "The lift-cage that once carried a girl down the shaft with a label on her is waiting for you, lined now in black velvet, with a cup of plum wine on the seat and no label anywhere.",
    "The Thousand Lantern bazaar goes quiet as you pass, then loud: the betting tablet has moved again, and every runner in the Abyss is racing to tell her the odds before you arrive.",
  ],
  immortal_citadel: [
    "A heavenly stair lowers from the clouds; each step rings like a bell until the Sovereign Citadel stands over you.",
    "Her golden seal opens a road through the sky that mortals are never shown, and it ends at her gates.",
    "The clouds between the pillars of the Verdict Stair stop drifting as you climb, and wait, as servants wait in a doorway. Above, a single finger is lifted on the Cloud Throne, and lowered.",
    "Grand Chancellor Lü meets you at the foot of the stair with a portfolio of objections to your visit, and escorts you all the way up while reading them aloud. He has written eleven. He seems pleased with the eleventh.",
  ],
  starfall_celestial_court: [
    "A falling star stops above your gate and waits. You step onto it, and the night carries you to her court.",
    "The constellations shift to make you a road; the Starfall Court rises at its end, lit from within.",
    "Star-Maiden Rou meets you on the lowest terrace with a lantern and a catalogue, and records the hour you arrive. She does not say why. Above, one astrolabe has turned to face the stair.",
    "Halfway up the stair a slip of paper flutters down to you in a neat hand: ‘You will say good evening. Don’t.’ The observatory lights come on above, one by one.",
  ],
  crimson_eclipse_abyss: [
    "The sun goes dark at noon and a road of red light opens beneath it, straight down into the Eclipse.",
    "Blood-red moths cover the sky like a veil; when they part, you stand at the Matriarch’s door.",
    "A goblet of eclipse-wine floats out of the red dark to meet you and leads you across the rubble-islands, bobbing politely at each gap, as if it has done this for someone before and got him lost.",
    "Her exiles line the rubble-stair to watch you climb, and every one of them raises a cup as you pass: a toast older than the Righteous Alliance, to the boy who refused her, and came back.",
  ],
};

/**
 * Her realm's journey once she is your wife and keeps her own realm: the road knows. Pass the bond stage to
 * `journeyLine` to use them (the plain lines play otherwise).
 */
export const REALM_JOURNEYS_WED: Record<string, string[]> = {
  ashen_blade_wastes: [
    "Twelve banners dip as you ride under them, and the thirteenth, the crooked one, does not dip at all: it is carried out to meet you by a War-Queen who has stopped pretending she was passing.",
    "The war drums of the Wastes play a beat you have not heard before. The drummer tells you it is the one for the Queen’s husband, and that she wrote it, and that he is not to tell you so.",
  ],
  velvet_abyss_citadel: [
    "The bazaar does not go quiet for you any more. It cheers, and throws plum blossom, and someone shouts the odds on twins, and from a high balcony a gilded fan snaps shut in outrage.",
    "The black velvet carriage takes you straight to the palace, past every lantern in the Abyss, and stops at a door the betting tablet lists only as ‘his’.",
  ],
  immortal_citadel: [
    "The second throne is empty when you reach the Cloud Hall, and the whole court bows to it as you cross the floor. The Empress does not rise. She moves one cloud aside with a finger, so you can see her face.",
    "A plain cup of mulberry tea waits at the head of the Verdict Stair, steaming, with no servant anywhere near it. It has been poured by someone who does not pour for anyone.",
  ],
  starfall_celestial_court: [
    "Every astrolabe in the Court is turned away from you as you climb, by order. Nobody is to read your arrival. Up on the open dome, one Saintess is trying very hard not to.",
    "The uncatalogued star you named together burns over the stair the whole way up, and the star-maidens on the terraces bow to it, and then to you, in that order.",
  ],
  crimson_eclipse_abyss: [
    "The eclipse comes early for you, a whole day ahead of itself, and the exiles grumble about it in the way that means they are delighted. At the top of the stair, someone has kicked off her rings.",
    "A goblet comes to meet you, and then a second, and then a woman thirty thousand years old who has given up sending goblets and come herself, barefoot on the rubble.",
  ],
};

/** One of her realm's journey lines (changes each time); a wife's realm has its own when the stage is given. */
export function journeyLine(realmId: string, stage?: string): string | undefined {
  const wed = stage === "wed" ? REALM_JOURNEYS_WED[realmId] : undefined;
  const lines = wed && Math.random() < 0.5 ? wed : REALM_JOURNEYS[realmId];
  return lines ? lines[Math.floor(Math.random() * lines.length)] : undefined;
}
