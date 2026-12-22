// Under your shadow (types.ts): roads, beasts, purges, bounties, caravans and shrines.
import type { ShadowKind } from "./types";

export const SHADOW_A: ShadowKind[] = [
  {
    id: "road_ambush",
    title: "Ambush on the Road",
    ward: "companion",
    foes: ["a Bloodfang wolf pack", "the Grey Kite band", "a troupe of Hollow Mask assassins"],
    setup:
      "Word comes on a torn talisman: {who} has been ambushed on the old road through {region}. At dusk {foe} struck from the treeline and closed the way ahead and behind. {They} holds a ring of broken stones, outnumbered and still standing. The talisman burns out halfway through the last line.",
    won: [
      "You come down out of the dusk like a falling blade. The first to lunge at {who} never lands; the second is thrown back into the trees by the weight of your presence alone. The ambush breaks the way a wave breaks on a cliff. You step through what is left, offer {them} your hand, and ask, quite calmly, whether anything is broken. {thanks}",
      "{who} hears you before seeing you: a single step on the stones, unhurried. Then the whole road holds its breath. You walk the circle of the ambush once, and wherever you pass, {foe} gives way, falls, or stops moving. When it is done you brush the dust from your sleeve. “Next time,” you tell {them}, “send word sooner.” {thanks}",
    ],
    fled:
      "You are still a valley away when the pressure of your coming rolls down the road ahead of you, and {foe} does not wait to meet it. You arrive to scattered tracks, all of them running, and {who}, staring at the horizon you came from. {thanks}",
    lost:
      "The ambush was worse than the word: {foe} had numbers and patience. You cut a way to {who} and hold it long enough for {them} to slip clear, then take a blow that throws you down the embankment. You rise bleeding, alone. Somewhere ahead {they} is free, and knows who came.",
    left:
      "You stay where you are. Days later {who} comes limping back along the road from {region}, an arm bandaged, few words to spare, and does not ask where you were.",
    annal:
      "On the old road through {region}, {foe} lay in wait for {who}. You came, and the ambush ended there.",
    hall:
      "In the Alliance tea houses they say {who} was bait, that the villain of Cloudpeak staged the ambush himself so the whole of {region} would watch him play the rescuer.",
    road:
      "A carter on the road through {region} swears to it: one man walked out of the dusk, and the ambush simply stopped. “No shouting, no banners. He just asked if {who} was hurt.”",
  },
  {
    id: "beast_tide",
    title: "The Beast Tide",
    ward: "people",
    foes: ["a tide of Ironhide boars", "a Thunderhorn stampede", "a horde of Mirefang wolves"],
    setup:
      "The spirit beasts of {region} have gone mad with the season, and {foe} is pouring out of the deep forest towards a farming village that pays its grain tithe under your seal. The headman has barred the gate with cart wheels. The walls are bamboo. The outer fields are already gone.",
    won: [
      "You land on the village gate as the tide reaches it. One breath of your aura and the front rank folds to its knees; the rest pile into them and stop. You walk out among them with your hands behind your back, and where you walk the beasts give way, then turn, then run. Behind you the gate opens a crack, then all the way.",
      "The tide comes over the last field like a brown flood. You are already standing in it. Your sword leaves its sheath once, a line of light from ridge to river, and the ground before the village is suddenly very clear. What survives scatters into the forest. A child on the wall throws you a rice ball. You catch it.",
    ],
    fled:
      "The beasts sense you long before the villagers do: a weight in the air, a sky gone too still. At the edge of the fields {foe} wheels and streams back into the forest, and the village watches dust settle where you have not yet arrived.",
    lost:
      "There are more of them than any report said, and something old and huge drives them from behind. You hold the gate until your arm will not lift, long enough for the villagers to flee up the ridge. From there they watch you walk out of the dust, bloodied, still between them and the forest.",
    left:
      "The tide passes through {region} and moves on. The village is rebuilt in a season, smaller, with a stone wall this time. The headman no longer hangs your seal above the gate.",
    annal:
      "When {foe} broke from the forests of {region}, you stood at a farming village’s gate, and the tide turned back there.",
    hall:
      "On the Alliance’s lecture terraces they say the villain of Cloudpeak called the beast tide down on {region} himself, so the farmers would kneel to the man who sent it away.",
    road:
      "The farmers of {region} tell it simply: the beasts came, the gate was bamboo, and then he was standing in front of it. “We have a stone wall now. We still don’t need it.”",
  },
  {
    id: "sect_purge",
    title: "A Righteous Purge",
    ward: "people",
    foes: [
      "Elder Wen Shouyi of the Radiant Dawn Sect",
      "Inquisitor Gao Ruiming of the Heaven’s Mirror Sect",
      "a Pure Lotus Pavilion purge column",
    ],
    setup:
      "Banners on the valley road: {foe} has come to {region} with a decree. A village there sheltered people under your seal through the winter, and the Righteous Alliance calls that consorting with demons. The villagers kneel in the square while their doors are chalked for burning. The decree calls it a cleansing.",
    won: [
      "You walk into the square while the decree is still being read. The torches go out, every one, at once. The elder at the front draws, and you take the sword from his hand and snap it across your knee. “You came to burn farmers,” you say. “Go home and tell your sect who stopped you.” They go.",
      "Their sword formation is elegant and ten centuries old. You walk through it as if it were mist. The righteous blades come at you in perfect order and fall in perfect order. When the last disciple lies in the mud, you pick up the decree, read it aloud to the villagers, and burn it with their own torch.",
    ],
    fled:
      "The decree is half read when someone recognises the qi climbing the valley road, and {foe} leaves the torches burning in the dirt and is gone before you arrive. The villagers are still kneeling, mostly from surprise.",
    lost:
      "The Alliance sent more than a purge: {foe} came with a sealing array, and it holds you. You break one corner of it, then another, and the villagers run through the gap into the hills. The last thing the righteous see is you, bleeding, laughing, still on your feet.",
    left:
      "You do not go. The village is burned clean, as the decree promised. Its people scatter to the cities and learn never to say whose seal once hung over their doors.",
    annal:
      "In {region} you stopped a purge led by {foe} against a village that had sheltered your people, and no house there burned.",
    hall:
      "In the Alliance’s halls they say the demon of Cloudpeak slaughtered righteous disciples in {region} to shield a nest of his followers, and that the villagers wept for the fallen elders.",
    road:
      "In {region} the farmers say the righteous came with torches and a paper, and the villain came with nothing at all. “He read their paper to us. Then he burned it. We kept the ashes.”",
  },
  {
    id: "bounty",
    title: "The Hunting Party",
    ward: "companion",
    foes: ["the Nine Hooks hunting party", "Old Crow Ruan Qi’s hunting party", "a Black Lantern bounty crew"],
    setup:
      "A notice is nailed to every crossroads post in {region}: a price on {who}’s head, paid in spirit stones, for standing with the villain of Cloudpeak. Now {foe} has taken the contract and the trail. {They} keeps moving, but the net is closing, and the hunters know these hills better.",
    won: [
      "You find the hunters before they find {who}. They have strung their nets across a pass, patient and clever, and you walk into the middle of it on purpose. The nets catch nothing. The hunters catch worse. When it is over you take the notice from the leader’s belt, write your own name beneath the first, and pin it to his chest. {thanks}",
      "{who} is cornered at a river ford when the hunters hear a voice behind them. “That price,” you say, “was written in the wrong currency.” The first to turn is the first to fall. The rest learn, briefly and thoroughly, why nobody collects on your people. You let one go, so somebody can carry the news. {thanks}",
    ],
    fled:
      "Good hunters know when a contract is worthless. The moment word spreads that you have left Cloudpeak for {region}, {foe} burns the notice and vanishes. You find {who} by a cold campfire, sleeping sitting up, and {they} wakes to your face. {thanks}",
    lost:
      "The contract was bigger than it looked: {foe} had help, and a sealing net woven for exactly your kind of strength. You tear a road through it for {who} and stay behind to hold it. You reach Cloudpeak days later, torn and furious. {They} is already there, waiting at the gate.",
    left:
      "You let {who} slip the net alone. It takes a month of hiding in {region} and leaves a scar that never quite fades. {They} comes home quieter, and the notice still hangs at the crossroads.",
    annal:
      "When {foe} took up the price on {who}’s head in {region}, you answered the contract in person. It has not been posted since.",
    hall:
      "In the Alliance’s bounty offices they say the price on {who} was just, and that the villain of Cloudpeak murdered honest hunters in {region} to keep his accomplice from the Tribunal’s justice.",
    road:
      "At the crossroads in {region} the notice is still up, with a second name written under the first. Nobody dares tear it down. “Safest post in the province,” the innkeeper says.",
  },
  {
    id: "caravan",
    title: "A Caravan Waylaid",
    ward: "people",
    foes: ["a Red Sash bandit company", "a Sandmaw wyrm", "Hu Shouren, the Smiling Knife"],
    setup:
      "A caravan flying your seal, forty carts of salt, cloth and medicine bound for your villages, has been waylaid in {region}. At the narrows {foe} struck without warning. The drovers have circled the carts and are holding with spears and prayer. The seal on the lead banner is already torn.",
    won: [
      "You arrive on the wind and stand on the lead cart. For a breath nobody notices; then everybody does. What follows is short. When the dust settles the narrows are clear, the drovers are counting carts, and you are sewing the torn seal back onto its banner yourself, badly, because it should fly while they finish the road.",
      "The attack has the carts surrounded when the sky over the narrows darkens. You do not draw. You simply let your strength out, the whole weight of it, and {foe} is pressed flat to the ground. You walk past to the caravan master. “Your medicine is late,” you say. “Go on. I will follow you to the border.”",
    ],
    fled:
      "The attack falters as your qi rises over the far ridge, and {foe} melts away into the hills before you even crest it. You find the drovers already rolling, singing rude songs about whoever ran.",
    lost:
      "The narrows are a trap within a trap, and {foe} is stronger than any road thief has a right to be. You buy the caravan the time it needs to run, and you pay for it in blood. The drovers look back from the far ridge and see you still standing in the narrows.",
    left:
      "The caravan never reaches your villages. Half the drovers walk home. The medicine is sold off in a market in {region}, and a winter cough goes untreated in places that trusted your banner.",
    annal:
      "In {region} you cleared the narrows of {foe}, and the caravan flying your seal reached its villages with every cart.",
    hall:
      "Among the Alliance’s merchant patrons they say the villain’s caravans carry poison and stolen treasure, and that he butchered the honest folk who came to inspect them in {region}.",
    road:
      "The drovers on the {region} road tie a scrap of his seal to every lead banner now. “Bandits can read,” one of them says. “Mostly they read that one, and leave.”",
  },
  {
    id: "shrine",
    title: "The Desecrated Shrine",
    ward: "people",
    foes: ["the Bloodlamp Cult", "a Pale Moth coven", "Deacon Ruo of the Thousand Mouths"],
    setup:
      "In {region} the common folk keep a small shrine to the river spirit: old stones and paper lanterns. By night {foe} came, smashed the offerings, painted the stones with blood and carried the old keeper away for a rite under the next dark moon. The villagers have no cultivators. They have your seal.",
    won: [
      "You find the rite in a cave beneath the hills, the keeper bound on a stone and the chanting already rising. The chanting stops when you speak. The cultists rush you in a ring of red sigils; you walk through the ring as if it were chalk. You carry the old keeper out on your back, and the cave falls in behind you.",
      "The cult’s lanterns hang in a dead forest, one for every soul it means to burn. You put them out one by one as you walk, and each one that goes dark takes a cultist with it. At the altar you cut the keeper’s ropes and say only, “Your shrine needs sweeping. Shall we go?”",
    ],
    fled:
      "Cults survive by knowing which powers to fear. When word reaches the altar that you have turned towards {region}, {foe} abandons the rite, the blood and the keeper. You find the old man alone in the cave, complaining about the damp.",
    lost:
      "The rite is further along than you knew: {foe} has called something into the cave from outside this world. You tear the keeper from the altar and throw him clear before it closes on you. You crawl out at dawn, scorched. The keeper waits at the cave mouth with a lantern lit for you.",
    left:
      "The dark moon passes. The keeper is never found. The villagers sweep the shrine, light new lanterns, and leave one unlit beside the door.",
    annal:
      "In {region} you broke the rite of {foe} beneath the hills and carried the shrine’s old keeper home.",
    hall:
      "The elders of the Alliance say the villain of Cloudpeak treats with demonic cults, and that the business in {region} was a falling out among thieves over a peasants’ shrine.",
    road:
      "The keeper in {region} tells it every festival: the cave, the blood, the man who walked in out of the dark and told the cultists to leave. “And they ran,” the keeper says. “They ran.”",
  },
];
