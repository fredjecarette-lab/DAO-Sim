// The journey to a sovereign's realm when you go to her from the Realms tab (components/world/RealmHall.tsx, `journey`):
// her escort carries you there at once, and one of these lines plays over her realm's painting on the way.

export const REALM_JOURNEYS: Record<string, [string, string]> = {
  azure_mist_valley: [
    "Her white cranes meet you at the Mountain Gate and carry you down through the mist, until the valley opens like a held breath.",
    "A path of cloud unrolls from your gate to her valley; it smells of rain and plum blossom all the way.",
  ],
  crimson_lotus_gorge: [
    "A palanquin of red lacquer is waiting, its bearers silent. The gorge swallows the sun, and the lotuses light the way.",
    "Petals of fire drift ahead of you through the gorge’s heat, over lotus pools that burn without smoke.",
  ],
  jade_merchant_city: [
    "Her own barge takes you upriver, flags of the Jade Throne snapping, while the city’s bells count your arrival.",
    "A courier’s jade token opens every toll gate on the road; by the last one, the whole market knows you are coming.",
  ],
  emerald_bamboo_sanctuary: [
    "The bamboo bends aside for you, stem after stem, as if the sanctuary itself had been told to let you in.",
    "A novice with a lantern leads you through green dusk, along paths that were not there a moment ago.",
  ],
  frostveil_domain: [
    "A sled of starlit ice carries you over the frozen sea; the cold bows, and the shattered stars hang low to watch.",
    "Frost writes your name on the air ahead of you, and every gate of the Frostveil opens before you reach it.",
  ],
  ashen_blade_wastes: [
    "Her outriders find you at the edge of the ash and ride either side of you, blades drawn, all the way to her banners.",
    "War drums answer your sword-light across the wastes; by the time you land, the whole camp is standing.",
  ],
  velvet_abyss_citadel: [
    "A carriage of black velvet descends without a sound and lets you out where the abyss keeps its lamps.",
    "Shadows take your hand at the rim of the abyss and lead you down, gently, as if you were expected.",
  ],
  immortal_citadel: [
    "A heavenly stair lowers from the clouds; each step rings like a bell until the Sovereign Citadel stands over you.",
    "Her golden seal opens a road through the sky that mortals are never shown, and it ends at her gates.",
  ],
  starfall_celestial_court: [
    "A falling star stops above your gate and waits. You step onto it, and the night carries you to her court.",
    "The constellations shift to make you a road; the Starfall Court rises at its end, lit from within.",
  ],
  crimson_eclipse_abyss: [
    "The sun goes dark at noon and a road of red light opens beneath it, straight down into the Eclipse.",
    "Blood-red moths cover the sky like a veil; when they part, you stand at the Matriarch’s door.",
  ],
};

/** One of her realm's journey lines (changes each time). */
export function journeyLine(realmId: string): string | undefined {
  const lines = REALM_JOURNEYS[realmId];
  return lines ? lines[Math.floor(Math.random() * lines.length)] : undefined;
}
