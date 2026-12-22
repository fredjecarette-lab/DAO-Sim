// Princess Feng Zhi’s nights in her spire (Jade Merchant Metropolis): see ./types.ts.
// robe: the name under the royal “We” · silk: the fourth watch she has kept since the road out of the capital ·
// couture: her mother’s spare white stone, and the child she is afraid to raise.

import type { RealmNightDef } from "./types";

export const REALM_NIGHTS_FENGZHI: RealmNightDef[] = [
  {
    id: "fengzhi_robe",
    set: "robe",
    title: "The Name Under We",
    pages: [
      "*Her private study at the top of the spire, the door barred and Stewardess Ling dismissed for the night with a single look. The balcony doors stand open on a thin crescent moon, and the candles on the bronze stand have burned down to the hour when even the guilds sleep.* *Feng Zhi sits on the edge of her desk beside the weiqi board, one hand resting among the stones, in a robe of lavender gauze so fine the candlelight goes straight through it: through to the purple bodice stitched with gold phoenixes, the bare curve of her waist hung with fine gold chains, the long line of her leg where the silk parts at the thigh.* “Sit where the candle is behind you,” *she says.* “We wish to watch your face while you decide what to look at first.” *Her voice is cool. Her fingers, among the stones, are not quite still.*",
      "*The little gold diadem is still pinned at the crown of her head, a jewel no bigger than a plum stone at its heart: the last piece of the court she wore up the ninety-nine stairs today.* *She reaches up and draws it free. For a moment she holds it in both hands, as if it might yet be needed, then lays it on the star maps, face down.* “There. You are the first to watch Us do that.” *A small frown.* “Me. Watched me.” *The phoenix pin stays in her hair; that one was her mother’s, and was never a crown.* *She looks down at her hands, empty, and laughs once, low and startled.* “How absurd. I have no idea what to do with them. Eight years, and I have never once had nothing to hold.” *You take one.* *She lets you.*",
      "*Later she leaves the robe where it falls and walks barefoot to the great round window, and the city lies below her like a board laid for a game: the canal black and slow, a scatter of paper lanterns drifting on it from the Lower Ward, the far hills grey with mist.* *Gold lattice crosses her bare back where the bodice laces, and the little briefs of purple and green lace ride high on her hips, tied at each side with a silk cord and a tassel that sways when she shifts her weight.* *She looks back at you over her shoulder.* “Do you know why I hire assassins for the Lantern Festival?” *She does not wait for an answer.* “I was born that night. At the hour the lanterns go up.”",
      "“My mother called me Little Lantern. Deng’er. No one else was allowed to; a third daughter has no milk name in the palace records, only a number.” *Her fingertip follows the curve of the window frame.* “She died the winter I was exiled, and the name died with her, and on the road south I began to say ‘We’. An exile who says ‘We’ is still a princess. It was armour. It still is.” *Below, a lantern turns and catches the light.* “Every year on my birthday the whole city looks up at once, and I cannot bear to be looked at for nothing. So I arrange knives. I would rather be tested than celebrated.” *She turns to face you, gold and lavender in the lantern light, her chin up as if for a verdict.* “I have never told the name to anyone. Not even Ling.”",
    ],
    ask: "“I have given it to you now, and I cannot take it back. Tell me, Sovereign: will you say it, or will you keep it?”",
    answers: [
      {
        label: "Say it softly, once: “Deng’er.”",
        reply:
          "*It is only two syllables, and she goes as still as a stone placed and not yet released.* *Then her breath leaves her all at once, and she puts her forehead to your chest so you cannot see her face.* “Unfair,” *she says into your collar.* “You said it the way she did. Low, as if it were a secret between two people at the back of a crowded hall.” *Her hands close in your robe.* “Do not wear it out. Once a year, on the night of the lanterns, and whenever I am being impossible.” *A pause.* “And now. Again. That one was too quick; We were not ready.”",
      },
      {
        label: "Keep it, for the day she needs it",
        reply:
          "“Keep it.” *She considers that the way she considers an opening, head tilted, her fingers tapping at her lips for a seal she is not holding.* “Yes. That is better. A name said every day becomes a word, and a word can be overheard.” *She steps close and fastens your collar with careful fingers, as if folding the name inside it.* “Then here is the arrangement. You will carry it, and one day, when I have lost something I cannot bear to lose, you will say it, and I will know I am still somebody’s.” *Her mouth curves.* “I trust you to choose the day. I have never trusted anyone with timing.”",
      },
      {
        label: "Call her “Highness”, and mean every syllable",
        reply:
          "*She blinks. Then she laughs, properly, the sound she makes when a game turns in a way she did not foresee.* “Highness. Standing here in two scraps of lace and a pair of tassels, with my crown face down on the star maps.” *She steps into your arms, still laughing.* “You wretch. You are telling me I need not stop being a princess for you to want me.” *The laugh softens.* “Mother would have liked that. The palace never gave her a title unless it wanted something from her.” *Her lips brush your jaw.* “Say it again, then. Highness. And then take me to bed as if it were an order.”",
      },
    ],
    close:
      "*She pinches out the candles one by one, the way she clears a board, until only the lanterns on the canal light the room.* *The diadem lies face down on the star maps all night.* *Some time before dawn, half asleep against your shoulder, she murmurs your name.* “{name}.” *No title, no ‘We’: exactly the way she meant you to say hers.* *By the time the harbour bell rings, the lanterns have all drifted out to sea.*",
  },
  {
    id: "fengzhi_silk",
    set: "silk",
    title: "The Fourth Watch",
    pages: [
      "*You wake to an empty pillow, still warm, and the small sound of a brush being rinsed.* *The fourth watch: the hour when the harbour lamps burn lowest and the junks at anchor creak like old men turning in their sleep.* *Feng Zhi sits on the edge of her writing desk among the evening’s scrolls, as if summoned to court and too impatient to dress for it: a strapless band of purple silk stitched with gold peonies, a ribbon of jade green beneath it, a hem of gold lace that stirs on her bare stomach when she breathes. Her briefs are the same silk edged with lace, two embroidered sashes falling from her hips almost to the floor.* *Her legs are crossed at the knee. Her half of the pact-seal lies beside the inkstone on its cord.*",
      "“Go back to sleep,” *she says, without turning from the window.* “It is only the fourth watch.” *Then, because you do not:* “I wake at this hour every night. I have for eight years.” *She smooths a scroll that does not need smoothing.* “On the road out of the capital the escort halted at the Yellow Ford, and at the fourth watch the sergeant came to the cart with a lantern and a length of rope. A princess who drowns crossing a river shames no one. There are forms for it.” *Her voice does not change at all.* “Ling was sitting up with her abacus on her knees. She looked at him and said, very clearly, ‘I am a bookkeeper of the Inner Treasury, and I am writing down the time.’ He went away.”",
      "*She slides off the desk, crosses to the round window and leans on the ledge with both arms, the harbour blue and gold below her.* *From behind she is all bare shoulders and the long dip of her spine, the silk band snug across her back, the lace briefs cut high and curving over her, her weight on one hip the way she stands at the lens to name ships.* “So I wake,” *she tells the water.* “I come here, and I count every mast, and I name every cargo, and when I have the whole harbour in my head I go back to bed. Ling thinks I am working. I let her.” *She looks at you over her shoulder, and in the harbour light her eyes are very dark.*",
      "“The night we sealed the pact, I slept through it.” *She says it the way another woman might confess to a murder.* “I woke at dawn with your arm across me and the harbour uncounted. Forty ships came in while I slept, and I do not know their names.” *Her fingers tighten on the ledge.* “I have never been so frightened in my life. Not at the ford. Not with knives on my stair.” *A breath.* “And under the fright, something worse. I wanted to do it again.” *She turns, her back to the window, the harbour lights behind her like a crown she has set aside.* “Do you understand what I am telling you? A woman who sleeps can be drowned.”",
    ],
    ask: "“If I stop keeping the fourth watch, Sovereign, someone must keep it for me. Tell me truly whether you want that, or whether you would rather I stayed the woman who never sleeps.”",
    answers: [
      {
        label: "“I’ll keep it. Every night I’m here.”",
        reply:
          "*She studies you as she would a column of figures, once down and once up.* “Every night you are here.” *It is not a question; she is entering it in a ledger.* “And on the nights you are not, I will wake, and count, and that will be my watch.” *She steps close and lays her palm flat on your chest.* “Very well. A partnership. And when you are away I will name the ships aloud to the window, so that you can hear them at Cloudpeak.” *Her mouth twitches.* “That was a joke. Mostly.” *She leads you back to bed by one finger hooked in your sash, and this time she lies down first.*",
      },
      {
        label: "Keep it with her: name the ships together",
        reply:
          "*She looks startled, and then, slowly, pleased.* “Together.” *She draws you to the window and sets your hands on the ledge, hers over them.* “That one, riding low: southern rice, short-weighted; We shall have words. That one with the patched sail is Ling’s plum wine.” *You name the third. You are wrong, and she corrects you with great tenderness.* *By the twentieth ship her voice is slowing; by the thirtieth her head is on your shoulder.* “You realise,” *she murmurs,* “this is how mothers put children to sleep. Counting.” *She does not ask you to stop. She never reaches forty.*",
      },
      {
        label: "Tell her to sleep, and let anyone come",
        reply:
          "“Let them come.” *She tastes the words.* *Then she laughs, low and wicked, and her eyes go to the dark stair beyond the door.* “Yes. Let some sergeant with a rope climb ninety-nine stairs at the fourth watch and find the Sovereign of Cloudpeak awake in my bed.” *She crosses to you and presses you back onto the pillows with one hand on your chest.* “Do you know, that is the most romantic thing a man has ever said to me. Every man I ever met offered to keep the dark away. You offer to be the thing in it.” *She settles against you, deliberately, all silk and warm skin.* “Wake me if anyone dies.”",
      },
    ],
    close:
      "*She falls asleep the way she does everything, decisively, her cheek on your chest and one hand closed around her half of the seal.* *The fourth watch passes. The harbour fills with masts she does not count.* *At dawn Ling knocks, hears nothing, and goes away again, and by noon the whole spire knows that the Princess has missed the guilds’ first audience for the first time in eight years.* *The guilds wait. They are very good at it.*",
  },
  {
    id: "fengzhi_couture",
    set: "couture",
    title: "The Spare White Stone",
    pages: [
      "*Her bedchamber in the spire, the bed curtains tied back and the harbour lanterns small and gold in the round window.* *Feng Zhi lounges in the gilded chair at the foot of the bed like a queen receiving an embassy she means to keep waiting: one arm along its carved back, her fingers idle in her hair, one leg crossed over the other and a stockinged foot propped on the footstool.* *Purple silk worked with gold cups her breasts and clings to her hips; slender garters run down from it to clip the tops of dark stockings patterned with lace like ink on rice paper.* “Husband.” *She lets you look, and counts it, unhurried, like coin.* “Sit. There is a stone We must discuss.”",
      "*On the little table beside her lies a single white stone, older and greyer than the rest of her set.* “My mother’s spare,” *she says.* “From the hollow under the centre point. You know the story: she kept it to cheat with.” *She turns it over with one fingertip.* “What I have never told anyone is how she cheated. She played me every evening of my childhood. And when I was losing, truly losing, she would slip this onto my side of the board and look out of the window.” *Her voice stays perfectly level.* “I was eleven before I noticed. I found it in its hollow the night of her funeral, and only then did I understand. She never once cheated to win. Only for me.”",
      "*She rises and goes behind the painted screen, and when she comes out again the purple is gone.* *She is in green: lace the colour of the city’s jade, cut over one shoulder and bare at the other, fine gold chains swung across her naked back like strings of coins, the little briefs of the same lace edged in gold and cut high. The dark stockings stay, their tops banded in green, and she has put on gold heels to cross the floor, which she never does for anyone.* *She sets one knee on the edge of the bed, on the wine velvet, and looks back at you over her shoulder.* “Purple is my father’s colour,” *she says.* “I have worn it under everything for eight years. Tonight I would rather be the city’s.”",
      "*Incense curls up from the bronze burner by the bed, and she watches it rather than you.* “I want a child,” *she says.* “I have known it since the wedding, and I have been afraid of it since the wedding.” *Her hand tightens on the velvet.* “I test everything I love. I tested Heaven with knives. I tested Ling for a year before I let her near my ledgers. I have tested you nine times since we were married, and you have passed all nine, and I cannot stop.” *Her voice drops to the smallest ‘I’ you have ever heard from her.* “The palace raised me to be a piece on a board. I do not know how to raise anything but a player. My mother knew. I only ever learned the knives.”",
    ],
    ask: "“So I will ask you plainly, as I have never asked anyone. If I give you a daughter, will you be the one who cheats for her when I forget how?”",
    answers: [
      {
        label: "Take the white stone, and promise",
        reply:
          "*You take the stone from the table. It is warm from her hand.* “I promise.” *She looks at it in your palm, and something in her face that has been held since she was nineteen lets go.* “Then I have used it,” *she says.* “At last. You remember what I told you: the day I use it, I am either desperate or happy.” *She closes your fingers over the stone, as she once closed them over a black one.* “Do not tell me which you think it is. Just this once, I should like not to know.” *She draws you down onto the velvet by your collar.*",
      },
      {
        label: "Tell her the nine tests were how she loves",
        reply:
          "*You tell her you noticed all nine: the letter left open on the desk, the schedule Ling ‘forgot’ in your sleeve, the blank decree. That they were the most attention anyone has paid you in a very long life.* *She stares at you.* “You noticed.” *A slow flush climbs her throat.* “You noticed, and you stayed, and you let me think you had not.” *She is half laughing, half furious.* “That is cheating.” *Then, more quietly:* “That is exactly what she did. Let me win, and looked out of the window.” *She takes your face in her hands.* “Very well. I will teach the child the knives. You will cheat.”",
      },
      {
        label: "Teach her to cheat better than both of you",
        reply:
          "*Her eyes widen, then glitter.* “Better than both of us.” *She turns the idea over like a captured stone.* “A daughter who hires her own assassins at twelve and cheats at weiqi in her father’s favour, purely to watch him squirm.” *She laughs, delighted and appalled.* “The palace would never survive her. My brothers would pay her an allowance to stay in the south.” *She moves up the bed towards you on her hands and knees, green lace and swinging gold, and stops with her mouth a breath from yours.* “It is decreed, then. We shall raise a terror.” *The ‘We’ is as warm as a hand.* “Begin.”",
      },
    ],
    close:
      "*The incense burns down to a grey thread, and the gold heels lie where she kicked them, one on the footstool and one beneath the desk.* *The green lace goes the way of the purple, somewhere among the sheets.* *She sleeps through the fourth watch without a word about it, one leg still in its stocking hooked over yours.* *At dawn the old white stone sits on the bedside table where one of you set it down, and neither of you can remember which.*",
  },
  {
    id: "fengzhi_mirror",
    set: "mirror",
    title: "The Unpriced Lot",
    pages: [
      `*The full moon sits in her round window like a coin on a counting board, and below it the pagodas of the Metropolis stand in tiers of lanterns all the way down to the harbour.* *Feng Zhi kneels on the carved rosewood couch beneath it, in emerald silk and gold lace, a robe of green silk fallen to her elbows.* *Her hair is not up in a princess’s knot. It is parted and wound into two buns, one above each ear, pinned with jade and gold, the way a girl of nine would wear it.* *She sees you see it, and lifts her chin.* “Do not laugh. Mother did my hair like this every evening before we played. I did it myself tonight. Three times.” *A pause.* “Ling offered. I said We would manage. We managed.”`,
      `*She touches one bun, checking it, the way she checks a figure twice.* “Since the red fell from my wrist I have been taking inventory.” *Her voice is cool and practical and entirely unconvincing.* “Every morning I wake and do not know what I am for. A third daughter is for marrying. An exile is for surviving. Fang Yi’s page had me for rescuing.” *Her mouth thins.* “I have been each of those, and priced accordingly. Now nothing is written, and I find a princess with no use is a very strange object. I keep turning her over, looking for the maker’s mark.” *She holds out her hand, palm up, a jade pin lying across it.* “Come down to the treasury with me, husband. There is one lot in this city I have never appraised.”`,
      `*The treasury lies beneath her study, and she wears its key on her own wrist: shelf upon shelf of the city’s pledges and collateral, bronzes and scrolls and lacquer boxes, every one tagged with a slip in her hand.* *Tall candles burn in iron stands. Behind the appraiser’s desk hangs a mirror framed in green jade.* “An old guild trick,” *she says.* “Hang the mirror behind the desk, so the seller watches his own face while you name the price. One learns more from the face than from the jade.” *She walks round the desk to where the sellers stand, and stops there with her back to you: gold lace low on her hips, the green robe trailing from one arm, the twin buns pinned high. The jade frame holds her like a lot on the block.* “I have sat behind that desk for eight years. I have never once stood in front of it.”`,
      `*She studies her reflection the way she studies a ship riding low.* “The left bun is lower,” *she says at last.* “Mother’s always was. I thought it was her hands. It seems it is our heads.” *She considers the lot.* “A woman of no use. Hair like a child’s. Out of the palace’s colour and into the city’s. Married to Heaven’s villain by her own choice, and she does not look sorry about any of it.” *She lays a blank appraisal slip on the jade ledge beneath the mirror and sets a brush beside it.* “Every lot on these shelves has its price. My father priced me at a number. Heaven priced me at whatever it cost to make a hero kind.” *In the glass her eyes lift from the lot to the bidder standing behind it.* “I have never once set my own.”`,
    ],
    ask: "“So write it, husband. And do not write ‘priceless’; that is what men say when they cannot do arithmetic.”",
    answers: [
      {
        label: "Write “Not for sale”, and seal it",
        reply: `*She reads it upside down before you have finished, as she reads every contract.* “Not for sale.” *A small, scornful sound.* “That is not a price. That is a refusal to trade.” *But she lifts the slip to the candle to dry the ink, and her hand is not quite steady.* “Every lot in this city is for sale, husband. That is what a city is. Except, it seems, the one who runs it.” *She ties the slip to the jade frame with a green cord and stamps it with her own seal, hard.* “There. Entered. If the guilds ask, We have been withdrawn from the market. Permanently. They may weep.”`,
      },
      {
        label: "Write one word: Deng’er",
        reply: `*You write her milk name and nothing else, and lay the brush down.* *She does not pick up the slip. She looks at it on the jade ledge, and then at the woman in the mirror, as if comparing a figure with its receipt.* “That is not a price,” *she says. Her voice has dropped all the way to ‘I’.* “It is a name.” *A long breath.* “The palace records had a number. Heaven had a part for me. You wrote what she called me.” *She turns from the glass and puts her forehead to your chest, so the mirror sees only the two buns and your hands at her back.* “Correct,” *she says into your robe.* “That is the correct appraisal. I shall have it framed.”`,
      },
      {
        label: "Give her the brush instead",
        reply: `*She takes the brush, weighs it, and narrows her eyes at you in the glass.* “You are making me do my own sums.” *She writes quickly, in a clerk’s hand, and turns the slip so you can read it: One copper, to the first bid.* *For a moment you do not understand. Then she glances up the stair towards her study, where her mother’s portrait hangs with a single copper still tucked behind its frame.* “The price at which Mother’s face came home,” *she says.* “Set by a rival who knew exactly what it was worth.” *She tucks the slip into your collar.* “And you bid first, husband. Long ago. Before I had even put myself on the block.”`,
      },
    ],
    close: `*She blows the treasury candles out from the far shelves inward, one breath to each, like a clerk closing the day’s columns, and leaves the moon to do the rest.* *The twin buns do not survive the night.* *At dawn the inventory clerk comes down with his lamp, finds two jade pins under the appraiser’s desk and a green silk robe hung over the mirror like a dust sheet, and goes very quietly back up the stairs to tell Ling that the treasury will not open today.*`,
  },
];
