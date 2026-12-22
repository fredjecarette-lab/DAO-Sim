// Oath scenes for Princess Feng Zhi (Jade Merchant Metropolis) and Matron Xuan Ji (Emerald Bamboo Sanctuary):
// their three court stages (MAIDEN_QUESTLINES) as pages over tale/<id>_court1..3, their word on your verdict,
// and the Sworn ceremony card. See ./types.ts.
import type { MaidenOathWriting } from "./types";

export const OATH_2: Record<string, MaidenOathWriting> = {
  /* ============================================================ Princess Feng Zhi · Jade Merchant Metropolis */
  fengzhi: {
    stages: [
      // I. An Audience Bought in Gold
      [
        {
          title: "Ninety-Nine Stairs",
          text:
            "*Your gold goes down to the harbour first: three chests, one for each harbour court, carried along the waterfront at noon so every clerk can count them. By evening a summons comes up the canal on jade paper. Princess Feng Zhi receives no one twice. This one requests a second audience, in her own hand, at dawn.*\n\n" +
            "*You climb the Emerald Spire’s ninety-nine stairs while the harbour is still grey. Guild-masters line the landings, pretending to wait on their own petitions, and every one of them is counting your steps.*\n\n" +
            "*At the ninety-ninth, Stewardess Ling bows exactly as low as protocol requires, and not a hair lower.* “Her Highness has laid out the board,” *she says.* “She has left you the losing side.”",
        },
        {
          title: "The Losing Side",
          text:
            "*The terrace hangs above a sea of cloud, the sun just clearing the peaks. Feng Zhi sits in teal and gold with a black stone between her fingers, a game three-quarters played before her, and the last of your chests open at her elbow. The courts had their share; this one she had carried up instead, to look at while she waited.*\n\n" +
            "“You broke a lucky boy on Our auction floor and did not scuff it,” *she says, without looking up.* “Whatever terms your banner set on this city afterwards, the city has not missed a single noon. That is the only compliment We give.”\n\n" +
            "“Then I’ll treasure it,” *you say, and take the white.*",
        },
        {
          title: "An Honest Answer",
          text:
            "*She taps one white stone near the corner: alone, hemmed in on three sides, one breath of liberty left.* “Our question. This stone can be saved at the cost of the board, or given up, and the board is won. Answer honestly, Sovereign. We will know.”\n\n" +
            "“I’d give it up,” *you say,* “and make the board pay a price nobody forgets.” *You lean back.* “But it’s the wrong question, Highness. You think you’re that stone. So does Heaven. You were never on the board. You’re the other hand.”\n\n" +
            "*The princess lets the silence run the length of the hall. Then her jade seal taps against her lips, once, twice.* “We will request a third audience.” *When she takes the stone back, her fingertips rest on yours a breath longer than the rules allow.*",
        },
      ],
      // II. The Lantern Festival, Rewritten
      [
        {
          title: "Lanterns and Knives",
          text:
            "*On the night of the Lantern Festival the whole Metropolis floats. Ten thousand lanterns lift off the canals, and the princess takes her tea on the spire’s lower terrace in full view of the crowd, exactly where the Script has always placed her.*\n\n" +
            "“Eight blades,” *she says pleasantly, pouring.* “Hired from the Lower Ward and paid in advance. Every year We hire them, and every year Heaven sends someone stumbling into their path to save Us. We like to know whom.”\n\n" +
            "*Your Fate Sight sweeps the stair. Seven of the hired men wear honest grey threads, bored and well paid. The eighth wears Correction black. He is not hers. Heaven has slipped a real knife in among the props, to be sure its rescue is a rescue.*",
        },
        {
          title: "Tea, Not Rescue",
          text:
            "“Seven of them are yours,” *you tell her.* “The eighth is Heaven’s. Keep pouring, Highness.”\n\n" +
            "*The knives come up the steps on the stroke of the festival drum, and they meet you first. You do not stand for the seven: a ripple of qi through the balustrade and they fold like dropped lanterns, groaning and very much alive. The eighth reaches the table. You catch his wrist, and his blade rings onto the flagstones at the princess’s feet.*\n\n" +
            "“Tell whoever lent you that thread,” *you murmur in his ear,* “that this scene has been recast.”\n\n" +
            "*Feng Zhi fills the second cup without a tremor and slides it across.* “Your tea, Sovereign. We kept it warm.”",
        },
        {
          title: "The Hero, Late",
          text:
            "*Footsteps hammer up the stair: a young man in green, sword drawn, running on whatever is left of Heaven’s appraising luck. Fang Yi has run the festival’s length to save a princess, and finds her pouring tea for another man among eight groaning bodies.*\n\n" +
            "“You are late,” *Feng Zhi tells him.* “You are always late. We have decided it is a matter of character.” *She lifts a third cup.* “Tea?”\n\n" +
            "*He looks at you, and whatever luck still carries him here every year looks at you too, and thins. He goes back down without a word. Only then does her hand stray to her wrist.* “Every year I sat here wondering whom Heaven would send,” *she says, and it is ‘I’, very quietly.* “This year I poured for you before the drum.”",
        },
      ],
      // III. By Our Own Decree
      [
        {
          title: "Forty Drafts",
          text:
            "*Velvet Lotus Incense smokes on her desk, and the observatory above the harbour has gone the colour of apricots. Feng Zhi has dismissed everyone: Stewardess Ling, the guards, the scribes who copy her decrees. She sits with a brush over a fresh scroll; you stand by the pillar behind her, because she asked you to stand where she could not see your face.*\n\n" +
            "“Forty drafts,” *she says.* “Every one begins ‘We’. A princess decrees for the throne behind her, even an exiled princess, even for a throne that threw her out.” *The brush hovers over the paper.* “I find I do not want a throne behind this one.”",
        },
        {
          title: "The Keys",
          text:
            "“You watched my wrist on the terrace,” *she says.* “Tell me what you saw.”\n\n" +
            "*So you tell her: a red thread, fine as silk, running from her pulse down the ninety-nine stairs and across the canals to a lucky boy. The Script’s princess, rescued and grateful, handing him the city’s keys, forgotten the moment the next heroine smiles.*\n\n" +
            "*Her mouth thins.* “And you? Will you take the keys in his place? Rule Us, as he would have?”\n\n" +
            "“I don’t want a princess who can be ruled,” *you say.* “I’d be bored within a week. I want the one who hires her own assassins.”",
        },
        {
          title: "A Breath Apart",
          text:
            "*She sets down the brush and rises. Her golden hairpin has slipped loose beside the star maps again; she does not fix it. She crosses the observatory with the same unhurried precision she gives a treaty and stops in front of you, so close that the incense smoke must find its way around you both.*\n\n" +
            "“Then I will not be rescued,” *she says,* “and I will not be ruled. I will choose.” *Her breath touches your jaw. Neither of you moves while the harbour bell counts out the hour.*\n\n" +
            "*A knock.* “Highness, the judges are on the stair,” *says Stewardess Ling, through the door.*\n\n" +
            "*Feng Zhi closes her eyes and steps back.* “Of course they are. We summoned them.”",
        },
        {
          title: "Signed With ‘I’",
          text:
            "*By the Metropolis’s oldest law, a decree binds only when three judges of the harbour courts have watched it signed and the harbour bell has rung it out over the water. The judges file in, Stewardess Ling behind them with the bell-cord. Feng Zhi writes without pausing, then reads it aloud with her eyes on you, not on them.*\n\n" +
            "“I, Feng Zhi, third daughter of a court that exiled me, was never rescued and will never be ruled. I choose. I swear myself to {fullName}, and I keep the Jade Metropolis in his name: its courts, its ledgers, its harbour, and me.”\n\n" +
            "*She signs. The bell rings out over the water, and the red thread at her wrist falls away like a cut lantern-string.* “There,” *she says.* “I decided.”",
        },
      ],
    ],
    verdict: {
      help:
        "*Feng Zhi taps her jade seal against her lips, studying the city you have just handed back to her.* “A gift. We dislike gifts; they cannot be taxed.” *A pause.* “I will remember it anyway.”",
      takeover:
        "*She stamps the tribute ledger without reading it, then slides it across to you.* “Our taxes will climb your mountain, then. We pay Our debts on time, Sovereign. Ask Our brothers.”",
      destroy:
        "*She stands in the Grand Auction Hall among the smashed lots Heaven salted for Fang Yi, and does not raise her voice.* “You have emptied the vaults he was written to buy. Every rigged lot, every cracked mirror that was secretly a treasure.” *Her jade seal taps her lips, once.* “Some of it was Ours. You did not trouble to tell Ours from his. We will rebuild what was Ours, Sovereign, and We will remember who did not ask.” *Her eyes are perfectly cold.* “Both are matters of bookkeeping.”",
    },
    swornTitle: "Jade Princess, by her own decree",
    swornLine: "“I was never rescued and never ruled. I chose. I, Feng Zhi, keep my city in your name.”",
  },

  /* ============================================================ Matron Xuan Ji · Emerald Bamboo Sanctuary */
  xuanji: {
    stages: [
      // I. Tea at the Sunken Springs
      [
        {
          title: "Bitter Channels",
          text:
            "*Your stones go into the mud before you do. Cloudpeak’s coin hires diggers for the channels the cauldron drank bitter, and by the week’s end the water runs a little sweeter in three villages. Elder Herbalist Lu tastes each channel at dawn and cuts a fresh notch in his bamboo tally, grumbling that nobody asked him to be grateful.*\n\n" +
            "*Then you walk up to the Sunken Spring Pavilion and join the line of petitioners on its steps, behind a farmer with a goose and a boy with a quarrel. In the Sanctuary no one is heard before they have had their tea. You see no reason to be the first.*",
        },
        {
          title: "Tea First",
          text:
            "*When your turn comes the Matron is already pouring, emerald silk slipping from one shoulder, the steam from your cup rising exactly as high as she means it to. Behind you the petitioners have stopped pretending not to stare. Beyond the railing a plain bronze cauldron smokes over its coals, brewing the springs’ medicine the slow way, the way it was brewed before Heaven sent a better one.*\n\n" +
            "“The man who broke that cauldron’s hold on my springs,” *she says,* “queuing behind a goose.” *She slides the cup across.* “Mm. Sit, young man. You paid for my channels and you waited for my tea. I can’t decide which is the stranger insult.”",
        },
        {
          title: "Guessing Games",
          text:
            "*She watches you drink. Not your face: your hands, the way you hold the cup, the way you let the tea cool exactly one breath and no more.*\n\n" +
            "“Young, your face says,” *she murmurs.* “Your hands say a hundred. And the way you sat down in a stranger’s pavilion, as if you’d built it, says older than my springs.” *She tilts her head.* “Older than me, young man?”\n\n" +
            "“Old enough to be rude about it,” *you say,* “and young enough to come back tomorrow.”\n\n" +
            "*She laughs, low, into her sleeve; the petitioners on the steps have not heard that sound in three years.* “Mm. We’ll see.” *Then she pours you a second cup, which she never does.*",
        },
      ],
      // II. Lotus for the Spring Heart
      [
        {
          title: "Hungry Soil",
          text:
            "*The cauldron’s hold is broken, but the soil remembers it. Near the scorched ring the bamboo roots grip the earth like fists, and beneath the Sunken Spring Pavilion the Spring Heart’s slow green pulse has begun to stutter, tugged sideways toward a hunger with no mouth.*\n\n" +
            "*Xuan Ji lifts three flagstones at the pavilion’s edge with her own hands. Below lie roots and wet stone and a seam of green light, beating like a sleeper’s heart.*\n\n" +
            "“It’s pulled like this since the cauldron went quiet,” *she says.* “The soil learned to be hungry, and hunger wants a master. The Script knows exactly whom it would like that to be.”",
        },
        {
          title: "Three Lotuses",
          text:
            "*You brought the Jade Lotuses down from Cloudpeak wrapped in wet silk. She kneels at the open earth and sets them along the seam one by one, and each takes root in light, the vein brightening beneath it like a lamp turned up.*\n\n" +
            "*While she works, your Fate Sight finds her thread: old grey silk with one red strand wound through it toward the scorched ring, and a little way on, a neat knot of black.* “You’re looking at something,” *she says, without turning.* “Tell me.”\n\n" +
            "“The Script has you giving the Spring Heart to a boy with a cauldron,” *you say,* “then dying gently, so he can mourn you prettily.”\n\n" +
            "*Her hands pause on the third lotus.* “Mm. That does sound like me. That’s the worst of it.”",
        },
        {
          title: "Practising No",
          text:
            "“Two hundred years,” *she says, sitting back on her heels,* “and I’ve never refused a guest. Not water, not tea, not one thing anyone asked for in that sweet humble voice.” *She tries the word under her breath, like a strange leaf.* “No.”\n\n" +
            "“Again,” *you say, kneeling beside her.* “As if you mean to be obeyed.”\n\n" +
            "“No.” *Better. She looks up at you, amused and a little startled at herself.* “No, young man.” *Her hand has come to rest on yours over the last lotus, and neither of you moves it. The vein glows steady beneath both.*\n\n" +
            "“Now the Spring Heart can bear it,” *you say,* “when you say that to someone who isn’t me.”",
        },
      ],
      // III. The Matron Keeps Something
      [
        {
          title: "Dusk by the Springs",
          text:
            "*Two bronze burners at the water’s edge smoke with the Velvet Lotus Incense you brought, and the falls have gone violet with dusk. Xuan Ji has had a low table carried out beside the springs and set with candles, a lantern, a golden pot and two green cups. She wears her finest emerald robes and the lotus crown she keeps for festivals, and she has brewed this pot four times since noon.*\n\n" +
            "*At a respectful distance the Sanctuary has gathered to pretend it is not watching: Elder Herbalist Lu with his tally under his arm, the spring orphans, a row of village aunties, and somewhere in the grove, Xiu Yin’s flute keeping the bamboo in tune.*",
        },
        {
          title: "What She Gave",
          text:
            "*She does not pour. That alone makes Lu drop his tally.*\n\n" +
            "“I’ve given everything away, you know,” *she says.* “Water to the Alliance, for thanks. Two centuries of my years to whoever knocked. Song Heng to their judges, at that gate, because I stood there and let them take him.” *Her voice stays perfectly even.* “And the Script had one last gift written for me: my Spring Heart to a sweet boy with a cauldron, and a gentle death so he could weep.”\n\n" +
            "*She looks at the two empty cups.* “I find I’m tired of being generous, young man.”",
        },
        {
          title: "A Thread Cut",
          text:
            "“Then let me take one thing off your hands,” *you say.* “With your leave.”\n\n" +
            "*She holds out her wrist without asking what. Your fingers find the red strand wound through her old grey thread, the one that runs toward the scorched ring and a hero’s cauldron, and you cut it the way one snips a wick.*\n\n" +
            "*She gasps: not pain, only lightness, like a woman setting down a basket she had carried so long she forgot it was there. Then she catches your hand before you can draw it back and holds it to her cheek while the falls count out a dozen heartbeats.*\n\n" +
            "“Mm,” *she says, very softly.* “Lu has had enough excitement for one evening.” *She lets go, and lifts the pot.*",
        },
        {
          title: "Two Cups",
          text:
            "*By the Sanctuary’s oldest rite a vow is sworn over spring water, two cups from one pot, the springs and bamboo its witnesses. Xuan Ji pours. The first cup she sets before you, as for every guest in two hundred years. The second she keeps, in both hands.*\n\n" +
            "“I, Xuan Ji, Matron of the Sunken Springs, have poured for everyone. Tonight I pour for myself. I swear myself to {fullName}, and keep the Sanctuary in his name. I won’t be given away again. Not to a cauldron, not to a story, not to anyone.”\n\n" +
            "*She drinks every drop, and the black knot in her thread slips loose and is gone. The flute in the grove climbs to its brightest key; Lu openly weeps.*\n\n" +
            "“Mm,” *she says, over the empty cup.* “The first thing I’ve ever kept.”",
        },
      ],
    ],
    verdict: {
      help:
        "*She presses a jade pass into your palm and pours, unhurried as ever.* “You healed my springs and handed them straight back. Mm. Drink first, young man. I’ve decided to like you.”",
      takeover:
        "*She pours, her hand perfectly steady.* “So my springs brew for your mountain now. Better a tribute I send than a cauldron that simply drinks.” *A slow sip.* “Mm. I’ll seal the first jar myself.”",
      destroy:
        "*She pours, as she has poured for every guest in two hundred years, and sets your cup on the far side of the table, out of your reach.* “You tore up the terraces Heaven planted for that boy and left his cauldron to ring itself hungry. Mm. Good riddance.” *She does not push the cup back.* “Two centuries everyone has taken from this Sanctuary and called it help. I had hoped you would be the one who didn’t.” *Her voice stays perfectly even.* “The ground you tore will need years to heal. So will I. Leave, young man.”",
    },
    swornTitle: "Spring Matron, who pours for herself",
    swornLine: "“Mm. Two centuries I gave everything away. This I keep: my springs, in your name, and myself, sworn to you.”",
  },
};
