import type { WeddingLines } from "./types";

// Household storyline lines for Ying Xue, Dugu Xue, Yan Ming, Mei Ying, Shu Yao, Shen Yi and Qing Mo.
export const WEDDING_LINES_C: Record<string, WeddingLines> = {
  yingxue: {
    proposal: `*She sniffs the air before you've finished, the way she does before every answer, and goes very still by the brazier.* “Principal Consort. Means I run the den. Keys, stores, who sits where, who gets thrown off the mountain.” *She draws her knife, cuts a second lock of white hair and presses it into your palm.* “Queen keeps her half of my oath. This isn't an oath, Big Cat; oaths can be released.” *She doesn't say yes. She walks out into the snow and comes back an hour later with a stag across her shoulders, which is how a ranger says it.*`,
    vow: `“Ranger's vow, so it's short. I'll walk your trail, keep your fire, and bring you the heart of anything that comes for this den. Lu would've laughed himself into a drift to see me in red; let him.”`,
    night: `*She bolts the door, drags every fur in the pavilion into a heap before the brazier and shrugs out of her wedding red with a ranger's total lack of ceremony.* “Rule seven,” *she murmurs, pulling you down into the pelts, amber eyes glinting.* “Bride gets the warmest spot. I'm the bride. That's you.” *Outside, the wind turns; inside, she banks the brazier low with one bare foot, and the dark closes over the furs.*`,
    morning: `*You wake to a fresh-killed hare on the pillow beside you and Ying Xue, still mostly asleep, sprawled warm across your chest.* “Breakfast,” *she mumbles, which is the closest she has ever come to thank you.*`,
    consortVow: `“Somebody else can run the den, Big Cat; I want the seat nearest the brazier and nearest you, and I'll fight anyone for it. I'll watch every road to Cloudpeak and bring your Consort whatever I kill, so long as I'm the one at your back.”`,
    blessing: {
      bless: `*She sniffs the air, then nods once.* “{consort} smells right. Steady. Doesn't spook.” *She tosses a fresh wolf pelt onto the empty cushion by the brazier.* “Pack's getting bigger, Big Cat. Good. More bodies, more warmth.”`,
      grudging: `*She takes her time, the way she takes a fresh track.* “{consort}. Don't know her spoor yet.” *Sniff.* “She gets a place at the fire. Not the middle; the middle's earned. Hurt you and I lose her somewhere in the north. I know a lot of north.”`,
      object: `*Her hand drifts to her knife and stays there.* “{consort} smells like prey that thinks it's a hunter. Seen that kind walk into a tomb laughing.” *She looks away, jaw tight.* “Your den, Big Cat. Your call. I'm still yours, all of me. I'm just going to sleep with one eye open.”`,
    },
  },

  duguxue: {
    proposal: `*She laughs, short and startled, then stops when she sees you mean it.* “The Script wrote me a husband once. A war-god, a leash and a kneel.” *She draws the nameless sword and lays it flat across both your hands, holding it there with hers.* “You're asking. Nobody ever asked.” *Her grin comes back, crooked and fierce.* “By the Tomb, Sovereign, yes, and if that was a feint I'll cut you in half.”`,
    vow: `“I don't kneel, so I'll stand here and say it straight. I'll guard your back, your house and your open side, the one you think nobody sees. Not a blade-bride: a wife who chose the fight, and she's choosing it for life.”`,
    night: `*She unbuckles her sword belt and, without being asked, hangs it on the far wall beside her brother's broken blade, well out of her own reach.* “No guard tonight. None.” *She drags you down by the wedding sash, grinning, and kisses you like a counterattack.* “Sloppy,” *she breathes against your mouth.* “Again.” *The lamp gutters out.*`,
    morning: `*She wakes first, as she always does, and hums the humming boy's tune against your shoulder: all five notes this time, the fifth one right.* “Breakfast. Then a rematch.”`,
    consortVow: `“Second seat's fine; I fought ninety-nine children for first place once, and I'm done fighting for places at tables. I'm here because I chose you, Sovereign, and nobody gets to rank that.”`,
    blessing: {
      bless: `*She grins.* “{consort}? Good. Solid footwork, honest guard, doesn't flinch.” *She claps you on the shoulder hard enough to bruise.* “Bring her to the Arena tomorrow. I want to see her with a practice sword, and I want her on my side when you're being smug.”`,
      grudging: `*She weighs it like a blade she hasn't tested.* “{consort}. Don't know her edge yet.” *A shrug.* “Fine. Yes. But she spars with me before the wedding, and if she breaks inside three exchanges, we talk again.”`,
      object: `*Her jaw sets.* “{consort} smiles with an open guard and keeps the knife in the other hand, Sovereign. I've watched her do it.” *She looks at you, and all the anger in her face is on your behalf.* “I won't stop you. I never have. But I'm sleeping with my sword in reach again, and that's on her, not you.”`,
    },
  },

  yanming: {
    proposal: `*She drops the tongs on the anvil with a clang and doesn't pick them up.* “Principal Consort? Me? Sovereign, I've got soot in my ears and I sign contracts with a thumbprint.” *Her big laugh starts and cracks in the middle, and when she speaks again it's very quiet.* “{name}. Ask me again, slower, so I know it's not the ale.” *You do, and she grabs your collar in both sooty fists and kisses you hard enough to leave marks.* “Yes. Gods, yes. Somebody ring the bell.”`,
    vow: `“My father said a forge is a kind of hearth, and I didn't believe him until you. I'll keep this one hot, fold every flaw into something stronger, and never let the temper crack. Twelve bells it took me to get one right; you I got right the first time.”`,
    night: `*She unknots the phoenix ribbon from her hammer haft and ties it, very deliberately, around your wrist instead.* “There. Now you're the heirloom.” *Then she shoves you back onto the bed with a laugh that rattles the rafters, and the forge-glow through the shutters is the only light left once she blows out the lamp.*`,
    morning: `*You wake to the new bell ringing over Cloudpeak, twelve long strokes, and Yan Ming at the rope in your wedding robe and nothing else, laughing.* “Told the whole mountain. Saves me gossiping.”`,
    consortVow: `“Not every blade has to hang over the mantel, Sovereign; some just need to be in your hand when it counts. Give me a forge by your hall and you by my fire at night, and nothing that comes for you will carry an edge that holds.”`,
    blessing: {
      bless: `*She lets out a laugh that shakes the quench trough.* “{consort}! Good metal, that one. Goes into the heat and comes out stronger.” *She slings an arm round your neck.* “I'll make her something for the wedding. Not a weapon; something pretty. Don't tell her. I want to see her face.”`,
      grudging: `*She turns the name over like a billet she hasn't struck yet.* “{consort}. Can't tell the grain till you've worked it.” *Then she points the hammer at you.* “Fine. Yes. But if she cracks under heat, Sovereign, she doesn't go back in my fire twice.”`,
      object: `*The hammer stops mid-swing.* “{consort}? There's a flaw in that one, Sovereign, right down the spine, and you can't hammer it out. I'd know.” *She sets the hammer down, which she never does, and her voice drops.* “{name}, I'm not leaving and I'm not sulking. I'm telling you where it'll crack, so you're not standing in front of it when it does.”`,
    },
  },

  meiying: {
    proposal: `*She laughs, of course: a long, silvery, theatrical peal, and conjures a dozen copies of herself to laugh along.* “Principal Consort! Darling liar, the fox who stole an empress's throne for an afternoon, keeping your household ledgers? Ye Mo will choke on her own earrings.” *You look past them all to the real one, who has stopped laughing.* *The illusions go out one by one until there is only her: one tail, one scar, and a voice gone small and plain.* “...Yes, {name}. Ask me nothing else tonight; I haven't a single trick left.”`,
    vow: `“I have sworn nine hundred years of vows, little villain, and broken every one of them beautifully. This is the first I have made with no glamour on my face and nothing up my sleeve. One tail, one heart, one liar: all of them yours, for as long as there is a you to keep them.”`,
    night: `*She leads you into the velvet chamber, lifts one hand, and every mirror in it goes dark.* “No copies tonight, darling,” *she purrs, unknotting your wedding sash with excruciating slowness while her one true tail winds possessively round your waist.* “Only the bride. Do try to keep up.” *She pinches out the single candle between two fingers, and her laugh is the last thing in the dark.*`,
    morning: `*She wakes curled against you with her fox ears out and her mouth open, sees you watching, and throws a glamour over herself so fast it comes out lopsided.* “You saw nothing, darling liar. I was radiant the entire night.”`,
    consortVow: `“A concubine? How deliciously scandalous; I shall wear the ribbon to Ye Mo's court and watch her count her earrings. Rank is only an illusion, little villain, and I am very good at those; the tail is the one true thing I own, and it is still yours.”`,
    blessing: {
      bless: `*She claps her hands, delighted.* “{consort}? Oh, I approve, darling liar. She blushes beautifully and lies terribly; I shall have such fun.” *Her tail sweeps across your knee, possessive even as she smiles.* “I'll leave a lantern burning at her door. Don't you dare tell her who lit it.”`,
      grudging: `*She examines her nails, which are momentarily gold.* “{consort}. Hm. Neither a threat nor a delight; how terribly restful.” *Her tail coils once round your waist, tight.* “Very well, little villain. She may have her ribbon. She may not have this.”`,
      object: `*Every fox-fire lantern in the room flares violet.* “{consort}? Darling liar, I have spent nine hundred years among liars, and that one is a bad one: all mask and nothing underneath worth stealing.” *The flourish drops, and her voice goes plain.* “I'm not leaving you. I'd simply like it noted that I said so, and that I'll be watching her with every tail I have. Even the false ones.”`,
    },
  },

  shuyao: {
    proposal: `*She is quiet for so long that the lanterns begin to dim, as if they too are holding their breath.* “Sovereign. This one has been a bride twice: once to a man who left, and once, on her own terms, to you.” *Her cold fingers find your wrist, light as paper.* “But to keep your house: to hold its keys, to know where everyone sleeps, to be the one the living come to...” *A small, startled sound that might be a laugh.* “If it please you, yes. No one has ever asked this one to stay anywhere before.”`,
    vow: `“Four hundred years ago this one stood at an altar until the cold took her, and the groom did not come. You came without being written to. This one will keep your lanterns lit and your door open until we are both tired of walking, and she is still not a bit tired.”`,
    night: `*At the second bell she stands in the doorway of the bridal chamber, veil in her hands, looking at you as though counting to be sure.* “He never came to this part,” *she whispers.* “You are here. You are still here.” *She lets the veil fall, the silver bell at her wrist rings once, and every lantern in the room dims itself, one by one, out of courtesy.*`,
    morning: `*Dawn finds her still beside you, cool against your shoulder and faintly, impossibly warm wherever you held her.* “The groom stayed until morning. This one is told it is customary, and finds she approves of the custom.”`,
    consortVow: `“This one does not need the first seat, Sovereign; she has stood at the head of an altar before, and it was very lonely. A lantern at your door and your hand when the dark is long will do, if it please you.”`,
    blessing: {
      bless: `*The lanterns brighten, quietly, all down the hall.* “{consort} said good evening to this one in the corridor, and meant it. The living rarely do.” *A small, grave bow.* “If it please you, this one will light a lantern at her door. Someone did that for me once, every night for four hundred years.”`,
      grudging: `*She considers it for a long, still moment.* “This one does not know {consort} yet; the dead take time, and so, it seems, do the living.” *A small nod.* “She is welcome, if it please you, provided she is kind to the household. If she is not, this one will know first. Ghosts hear through walls.”`,
      object: `*She goes perfectly still, and one by one the lanterns along the hall go out.* “{consort} looks at you, Sovereign, the way the Script once looked at this one: as a reward to be collected.” *In the dark her cold hand finds yours, and holds.* “This one will not leave. She has never left anyone. But she would fail this house if she did not say it once, plainly.”`,
    },
  },

  shenyi: {
    proposal: `*She stands very straight while you ask, every ribbon perfectly still, and answers with immaculate formality.* “This one requests a moment to consult the rites.” *She takes out the list of forty-one forbidden things and unfolds it to the last line, which you have never been allowed to read.* “Item forty-one: to be someone's wife because she chose it, and not because Heaven wrote it.” *Her composure cracks clean through, scarlet to the ears.* “Yes. Obviously yes, {name}; I have had the rite drafted for weeks, I simply did not expect you to ask before the fortieth draft.”`,
    vow: `“By the Pavilion's rites, a vow requires a witness, a sword and a sentence. The witness is the whole sect, the sword lies beside yours with the hilts together, and the sentence is the one I passed on the cloud-steps: this one walks beside you, to see that you answer for everything. For life, this time, and with no appeal.”`,
    night: `*She slides the bolt, deliberately, and turns to you in her wedding white with a single red ribbon at her wrist.* “This one apologises in advance for...” *She does not finish it; she never has.* *She holds out the red ribbon for you to untie instead, and when it falls she reaches past you without looking and puts out the lamp.*`,
    morning: `*She is awake before you, sitting up very straight with the list on her knee, ticking boxes with a fine brush.* “Several items,” *she reports, without a trace of shame,* “have been satisfactorily concluded.”`,
    consortVow: `“This one accepts the rank of Imperial Concubine by her own verdict, and asks that the record show no one ordered it. Rank was the Tribunal's language; what remains when she sets it down is a sword beside yours and a conscience at your shoulder.”`,
    blessing: {
      bless: `*She bows, by the rites, and then breaks them with a smile.* “{consort} has an honest face and keeps her word. This one checked; she always checks.” *She unties a red ribbon from her own sleeve and holds it out.* “Give her this from me. The rites require a gift of welcome, and I have never wanted to obey a rite more.”`,
      grudging: `*She considers it as she would a petition, hands folded.* “On the evidence, this one has no objection to {consort}, and no great affection either.” *A crisp nod.* “The verdict is yes, provisionally, pending her conduct. This one will be observing it.”`,
      object: `*Her back goes rigid, every ribbon still.* “This one formally objects. She has observed {consort}, and does not trust what she has seen; the Pavilion taught her to look away from such things once, and she will not do it twice.” *Then, quieter, the composure cracking.* “I am not leaving you, {name}. I am your wife and your conscience, and today the conscience has to be louder. That is all.”`,
    },
  },

  qingmo: {
    proposal: `*She sets down her brush very precisely.* “Strictly speaking, the Principal Consort is a matter of household administration: seals, ledgers, precedence at table. The record suggests I am overqualified.” *Her voice is perfectly level; her hand, without her noticing, has picked the brush up again and is writing ‘yes’ on the inside of your wrist, over and over, among the ink lotuses.* *She looks down at it, goes faintly pink, and does not stop.* “Footnote: yes. Footnote to the footnote: I could have written it in the Annals, but I wanted the primary source to watch me write it.”`,
    vow: `“I have written six hundred years of other people's history, and most of it was a lie I was told to tell. This entry I write myself, with a cheap reed pen and no Tribunal ink: ‘She married him of her own will, and the record is not ambiguous.’ Footnote: there will be no corrections.”`,
    night: `*She closes the Annals, locks them, and for the second time in her life drops the key into the inkwell.* “Strictly speaking,” *she murmurs, unpinning her hair with ink-stained fingers,* “a wedding night is a private document.” *She paints one small lotus over your heart with a wet fingertip, and blows out the lamp before you can read what it says.*`,
    morning: `*You wake to a page of the Annals open on the pillow, ink still wet, and Qing Mo very badly pretending to be asleep.* *It is the old entry on the Chronicler herself, ‘No personal history of note’, struck through, and in the margin, in her finest hand: ‘Disputed.’*`,
    consortVow: `“Concubine remains a ridiculous title for a historian, and I have already drafted four pages of footnotes objecting to it. Read them later, privately; the last one says I would take any rank at all to stand in your record, and I would prefer it not be quoted.”`,
    blessing: {
      bless: `*She opens the Annals and writes without being asked.* “‘In this year {consort} entered the inner court, to the Principal Consort's considerable approval.’” *She blows on the ink.* “I've cited myself as the source. Strictly speaking, that's poor practice. I find I don't mind.”`,
      grudging: `*She considers the name as she would an unverified source.* “{consort}. The record on her is thin, and I have read it twice.” *She dips her brush.* “Provisionally approved, pending further evidence. I'll be taking notes; I always am.”`,
      object: `*Her brush stops above the page, and a drop of ink falls and spreads.* “I'll write it, because you've asked. I won't write that I approved. {consort} rewrites things she has no right to, and I spent six hundred years doing that; I know it when I see it.” *She sets down the brush and lays her ink-stained hand over yours.* “Footnote: none of this changes the main text. The main text is you.”`,
    },
  },
};
