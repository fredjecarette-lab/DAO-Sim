import type { ShadowKind } from "./types";

export const SHADOW_B: ShadowKind[] = [
  {
    id: "disciples",
    title: "Disciples Cornered",
    ward: "people",
    foes: ["a Rotfang wolf pack", "the Hollowbone Brotherhood", "Elder Qu Hanzhi of the Iron Lantern Sect"],
    setup:
      "Seven outer disciples of Cloudpeak went down into {region} for herbs and spirit stone. A runner comes back alone, sleeve torn, with one name on his lips: {foe}. The rest are holding a ravine mouth with training swords and a single talisman. They will not hold till dusk.",
    won: [
      "You land in the ravine mouth between seven shaking swords and the whole of {foe}. Nobody sees you draw. They only see what is left afterwards, and the quiet. You turn to the disciples. “Who held the left flank?” A trembling hand goes up. “Good. You lead the way home.”",
      "The youngest disciple has her talisman half lit when the light changes. Your qi falls on {foe} like a mountain set down on ants. One cry, cut short. Then you are brushing ash from a sleeve and checking each face by name, all seven. “Herbs?” you ask. Someone lifts a basket. “Then the trip was not wasted.”",
    ],
    fled: "Word runs ahead of you down the ravine: the master of Cloudpeak is coming himself. Before you reach it, nothing is left of {foe} but trampled grass, dropped weapons and seven disciples staring at an empty road.",
    lost: "There is more to {foe} than the runner said. You break the line and take a wound that opens your side to the rib, and you hold the ravine long enough for seven disciples to run. They look back once. They all saw who stood there.",
    left: "You stay on the mountain. Four of the seven come home three days later, carrying the other three. The training swords go back on the rack. Nobody says your name at supper.",
    annal:
      "In {region} the Sovereign went down himself for seven outer disciples cornered by {foe}; all seven came home, and the ravine was quiet after.",
    hall: "A Righteous Alliance elder, over tea: “Cloudpeak’s master butchered {foe} in {region} over a few herb baskets. That is a demon’s temper. Today it is outlaws in a ravine; tomorrow it will be us.”",
    road: "A herb-woman of {region}: “I saw him come down the ravine. Not running. Walking. And those children of his stopped shaking the moment they saw him. Say what you like about Cloudpeak. Their master comes.”",
  },
  {
    id: "destiny_retainers",
    title: "The Young Master’s Claim",
    ward: "companion",
    women: true,
    fits: ["linyue", "qingxue", "mingyue", "zhaolinyu", "yaoling", "xiuyin", "qinshuang", "duguxue", "meiying", "shuyao", "shenyi"],
    foes: [
      "the sworn brothers of the Ninefold Sword Pavilion",
      "the Gilded Lotus retinue",
      "Old Steward Hu and his eight blades",
    ],
    setup:
      "A courier bird drops at your feet, one wing bloodied. In {region}, {who} is surrounded by {foe}, sworn followers of a Son of Destiny. They carry a page of the Script like a warrant: {they} was written as their young master’s bride, and they have come to collect what the page promised him.",
    won: [
      "They are reading the warrant aloud when you step between them and {who}. You take the page from the herald’s hand and read it yourself. “Badly written,” you say, and it burns in your fingers. What follows is short. {who} watches the last of {foe} kneel in the mud, then looks at you. “Took your time.” “I was reading.” {thanks}",
      "The ring closes on {who}, blades out, every face certain. The Script has promised them this. Then the sky over {region} darkens with your qi, and their certainty breaks before their swords do. You leave {foe} just enough breath to carry a message home: whatever their young master was promised, {who} was never his to own. {thanks}",
    ],
    fled: "Halfway there you let your intent unfold, once, the way a man lets a sleeve fall back from a blade. When you arrive, {who} stands alone on the road in {region}, holding the warrant {foe} dropped in the scramble to leave. {thanks}",
    lost: "There are too many of {foe}, and they fight with borrowed luck: every killing blow you throw meets a stumble, a gust, a lucky parry. You are driven back bleeding. But {who} saw you cut through half a retinue to reach {them}, and now refuses to kneel to a page of Heaven’s writing.",
    left: "You stay where you are. {who} comes back a week later, alone, with a new scar along one wrist, and does not speak of the young master’s men. Nor do you.",
    annal:
      "In {region} {foe} came with the Script’s warrant for {who}; the Sovereign tore it up in person, and the young master’s claim was never pressed again.",
    hall: "A Righteous Alliance envoy: “The villain of Cloudpeak stole the bride Heaven itself promised a Son of Destiny, then cut down the loyal retainers who came to set it right. Mark it. Heaven keeps accounts.”",
    road: "A porter in {region}: “Those fine swordsmen strutted in waving a scroll, saying a woman was owed to their master like a horse. Then he came. Nobody owns anybody, he said. They left on their knees.”",
  },
  {
    id: "corrector",
    title: "The Correction Comes",
    ward: "people",
    foes: [
      "a Corrector with a face of blank jade",
      "the Faceless Magistrate of the Ninth Margin",
      "three Hollow Scribes of Heaven",
    ],
    setup:
      "In {region} lives a farmer’s family who should have drowned in last spring’s flood. You were passing; they did not. Now their gate has a visitor: {foe}, with a brush dipped in ink that never dries, come to correct the error. The neighbours have shut their doors.",
    won: [
      "A voice without a mouth: “This line is in error.” You step into the line. The brush comes down on you instead, and Heaven’s ink finds it cannot write you; you were struck off ten thousand years ago. Then you answer with your fist, and {foe} comes apart into blank paper blowing down the lane.",
      "The family huddles behind you, the old man clutching a hoe. Light pours from {foe}, the cold light of a law that has never once been wrong. You let it break on you like surf on a cliff. “Your author owes this house a spring flood,” you say. “Collect it from me.” The light goes out. The hoe stays raised.",
    ],
    fled: "Something in the margins of Heaven reads who is coming and revises its plans. When you reach the gate in {region}, {foe} is gone, and the ink on the family’s doorpost has run like rain.",
    lost: "Heaven sent more than a clerk this time. The law in {foe} bends your qi back on itself, and you are thrown through the family’s wall into the yard. Blood in your mouth. But the father saw you rise again between his children and the light, and the light hesitated.",
    left: "You do not go. In {region} the river rises out of season one quiet night. By morning the house is gone, and the village remembers that field as always empty.",
    annal:
      "In {region} {foe} came to correct a family whose fate had strayed; the Sovereign stood in the line instead, and the family lived on, unwritten.",
    hall: "A Tribunal herald, reading in the square: “The criminal of Cloudpeak has struck down an officer of Heaven at its lawful work. Every life he shelters is a lie against the Script, and lies are corrected.”",
    road: "A farmer’s wife of {region}: “It had no face, that thing. It wanted our names. He stood in front of us, and after that it couldn’t find them. We still have them. Our names.”",
  },
  {
    id: "river_pirates",
    title: "The River Takes Hostages",
    ward: "people",
    foes: ["the Red Oar raiders", "Captain Lou Sanbao’s Blackwake fleet", "the Drowned Bell pirates"],
    setup:
      "A ferry town in {region} has gone quiet. Its boats are burned to the waterline, its headman hangs by his wrists from the toll chain, and the jetty belongs to {foe}. Every family is locked in the salt warehouse. The ransom is the town itself, in silver, by the third bell.",
    won: [
      "You do not come by the road. You come up the river, walking on it, and the water lies flat and still under every step. From the jetty, {foe} empty their crossbows at you. The bolts stop a hand’s breadth from your coat and drop. Then the toll chain is in your hand, and it weighs far more for them than for you.",
      "The salt warehouse door comes off its hinges and lands in the river. Behind it, the townsfolk see one figure in black against the morning glare. Of {foe}, nothing is left on the jetty but hats floating downstream. You cut the headman down yourself. “Cloudpeak will pay for new boats,” you say. “Do not thank me. Row.”",
    ],
    fled: "Fishermen downriver see sails come about in a hurry, a whole fleet scrambling for open water. Someone on the jetty had shouted a name. By the time you reach {region}, all that remains of {foe} is a smudge on the horizon.",
    lost: "On the water, the advantage lies with {foe}. A tide formation sunk in the riverbed drags you under twice. You surface cut and half drowned, and fall back to the bank. But the warehouse door is open behind you; half the town ran while the river held you.",
    left: "The ransom is paid in {region}, every coin the town had. The ferry runs again next season under a new headman, who does not look at anyone on the far bank.",
    annal:
      "In {region} {foe} held a ferry town for ransom; the Sovereign walked up the river himself, and the toll chain was struck from the jetty.",
    hall: "A merchant elder of the Righteous Alliance: “Cloudpeak now owns the river trade in {region}. He drowned rival captains to get it. Call it a rescue if you like. I call it a toll with a new owner.”",
    road: "A ferryman’s daughter: “He walked on the river. On it. And when Pa tried to thank him, he got cross and told us to row. We named the new boat after his mountain.”",
  },
  {
    id: "stolen_children",
    title: "Children for the Cauldron",
    ward: "people",
    foes: ["the Ninth Cauldron Sect", "Pill Demon Chou and his pale acolytes", "the Weeping Furnace cult"],
    setup:
      "A hamlet high in {region} wakes to empty cradles and small footprints in the frost, leading uphill. The tracks end at the furnace caves of {foe}, where children are rendered into longevity pills for elders who want one more century. The mothers have walked to your gate on bleeding feet.",
    won: [
      "The cave is ward-sealed and smoking. You do not knock. Inside, the great cauldron’s lid lifts by itself and folds like paper, and every face of {foe} turns to the door. You are already standing among the children. What you do to the grown men in that cave takes less time than the children need to stop crying.",
      "Fire answers fire. Their furnace qi climbs the cave walls in green tongues, and yours swallows it whole. Of {foe} you leave nothing to rebuild with: not a cauldron, not a recipe, not a name. Then you kneel, because the children are small, and ask each one where home is. The hamlet counts them twice. None missing.",
    ],
    fled: "When you reach the caves, the fires are still warm and the cages hang open, unlocked in a panic. Of {foe}, only footprints running the other way. Even those who cook children know what kind of man was coming.",
    lost: "Whoever leads {foe} has eaten a hundred years of stolen lives, and it shows. You are hurled out of the cave with your arm broken in two places. But the cages are open behind you, and the children who ran saw who held the door.",
    left: "The mothers go home. In spring the hamlet in {region} plants a row of small pines along the path, one for each name. Nobody comes up the mountain to ask why.",
    annal:
      "In {region} {foe} took children from a mountain hamlet for the cauldrons; the Sovereign broke the furnace caves, and every child came home.",
    hall: "An alchemist of the Righteous Alliance, lowering his voice: “Cloudpeak razed a whole alchemical lineage in {region}. No trial, no tribunal. Today it is a demonic sect. Tell me, who will it be tomorrow?”",
    road: "A shepherd from the hamlet: “He carried my girl down the mountain on his shoulders. She calls him the quiet uncle. The sects say he is a demon. Fine. Then demons bring children home.”",
  },
  {
    id: "old_claim",
    title: "An Old Claim",
    ward: "companion",
    fits: ["liuqing", "mingyue", "huaqian", "qingcheng", "hanfeng", "xiewuyou", "shenlian", "ruoxi", "yanluo", "lingxiao", "yingxue"],
    foes: ["the Iron Shackle enforcers", "a troupe of hired blood cultivators", "the Ledger Hall’s debt hounds"],
    setup:
      "Someone from {who}’s past has come to {region}: an old master with a contract, or a clan with a debt it swears was never paid. With them ride {foe}. They mean to drag {them} back to the life {they} left behind, by force if the papers are not enough.",
    won: [
      "The old master unrolls the contract with great ceremony. You do not read it. You look at {who}, then at {foe}, then back at the master. “That contract was with someone who no longer exists,” you say. “This one stands with Cloudpeak.” The fight after that is a formality. You return the contract folded into a small paper crane. {thanks}",
      "{who} has drawn steel and is about to lose, badly and proudly, when you arrive. You do not take the fight away. You stand at {their} back and let {foe} learn what that means: every blow that should land, doesn’t. When the old master finally runs, it is {who} who blocks the gate. {thanks}",
    ],
    fled: "The old master in {region} hears whose name stands behind {who} now and sets his teacup down without a sound. By the time you arrive, the dust of {foe} is still settling on the road home, and the debt lies torn in two on the inn table. {thanks}",
    lost: "The old master planned for you. Wards in the inn floor turn your qi to lead, and the hired blades of {foe} take you apart a piece at a time. You are driven out bleeding. But {who} saw you walk into the trap with your eyes open, and will not forget it.",
    left: "You let {who} settle it alone. {They} comes back a month later, thinner, with an old contract burned to ash in a pouch, and asks only for a bath and silence.",
    annal:
      "In {region} {foe} came with an old claim on {who}; the Sovereign answered it in person, and the claim was struck from every ledger.",
    hall: "A Righteous Alliance magistrate: “A lawful debt, a lawful contract, and Cloudpeak answered both with the sword. That is how villains keep followers: they sever every honest tie but the one to themselves.”",
    road: "An innkeeper of {region}: “They came with papers, saying they owned somebody. He came with nothing. Sat down, ordered tea, and told them the papers were wrong. Turns out he was right.”",
  },
];
