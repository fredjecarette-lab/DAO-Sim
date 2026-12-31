// Gu Qingcheng's undertaking: an old lady for a window. The widow who took the lease nine years ago, when nobody would let a
// house to a woman of twenty-five alone, has never existed; the street is very fond of her. Kept from her own files: nine
// years of copying at the Citadel, nine years free, the hand she could never change, and “my lord” when nobody is by.
import type { Undertaking } from "./types";

const SHADOW = { art: "halls/shadow_hall_3", name: "The Shadow Hall" };
const STREET = { art: "cities/jade_harbor", name: "Slipper Street, by the Harbour" };

export const UNDERTAKING_QINGCHENG: Undertaking = {
  id: "qingcheng",
  title: "The Lady in the Window",
  hook: "A respectable widow is about to be congratulated, and she doesn’t exist",
  place: SHADOW,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "A Widow of Good Family",
      open: {
        pages: [
          `Gu Qingcheng has asked you to look over a piece of writing. It’s a death notice, on good grey paper, in a hand you don’t know: stiff, old-fashioned, with a shake on the down-strokes.\n\n*Hou Meilan, widow, of Slipper Street by the harbour. In her eighty-second year, in her sleep, after an illness which she did not mention to anybody.*\n\n“It’s very good,” you say.\n\n“It’s the fourth draft.” She takes it back and lays it face down. “There is a difficulty. She isn’t ill.” She squares the paper with the edge of the desk. “There is a second difficulty. She isn’t anybody.”`,
          `Nine years ago nobody in the Metropolis would let a house to a woman of twenty-five with no husband, no papers and a habit of looking for the back door. So a widow of good family took the lease, and Gu Qingcheng was engaged as her companion. Mistress Hou has a bad hip. Mistress Hou does not receive. In nine years she has paid her rent on the third of every month, written eleven letters to the ward office about the drains, and been a shadow on a blind, with a lamp behind it that goes out at ten.\n\n“I have a string for the lamp,” says Gu Qingcheng. “They did mend the drains. She was very persistent.”`,
          `But there is a new registrar in the ward, a Mr Fan, who is young and conscientious. “The most expensive kind.” On the Day of the Long-Lived he will stand in the street with a band, and present every householder over eighty with a bun in the shape of a peach, and Mistress Hou must come to her window and be thanked.\n\nCan’t he be bought? “For fourteen taels. I had the purse in my hand.” She looks at the hand as if it had let her down. “He would strike her off the register, you see. So would the notice.” The tips of her ears have gone pink. “I find I should like her to wave. Once. I want you to help me build an old lady, my lord, and I’d be obliged if you didn’t smile until you were in the corridor.”`,
        ],
        ask: "She turns the notice over again, and doesn’t pick it up. “You’re entitled to one question.”",
        answers: [
          { label: "“What did she say to you, all those nights?”", tone: "neutral", reply: `She’s so startled that she answers. “‘You’re late.’” Then, after a moment, “‘There’s soup.’ There wasn’t, naturally. One has to practise a voice, if one may be asked to use it through a door.”\n\nShe locks the notice in a drawer and tries the lock. You’re halfway down the corridor before it strikes you that a voice for sending away tradesmen has no need to know about soup.` },
          { label: "“Is she a good woman, this widow?”", tone: "righteous", reply: `“She’s appalling,” says Gu Qingcheng, with real warmth. “She disapproves of fish. She’s been rude to two magistrates. When the boy next door broke her window she charged his father four coppers, and then she sent the boy a kite.”\n\nShe hears herself. Both hands go flat on the desk. “I bought the kite,” she says. “I entered it under repairs.”` },
          { label: "Go out to the corridor and smile", tone: "demon", reply: `You get up, bow, go out, and shut the door behind you. When you come back in she’s sitting exactly as you left her.\n\n“I counted to forty,” says Gu Qingcheng. “Mistress Hou would have come after you with a broom.” She writes something small on a slip and pushes it across. It’s a bill. *To one smile, on credit.* She very nearly gets through the whole transaction with a straight face.` },
        ],
      },
      needs: [
        { kind: "resource", key: "ghost_willow", effort: 1, use: "withies that bend like elbows" },
        { kind: "resource", key: "heron_plume", effort: 2, use: "white hair, going thin" },
        { kind: "resource", key: "lodestone", effort: 1, use: "a hand worked from the floor" },
      ],
      beside: { skill: "hunting", minutes: 15 },
      asides: [
        {
          id: "qingcheng_u1a",
          line: `Her hair went white in the second year. I had planned on grey. But the tax assessor had been particularly offensive about the rear wall, and I came home and thought, that will have turned it.`,
          replies: [
            { say: "What colour was it before?", back: `Black. She was a beauty, in a hard sort of way. There was a cousin who drowned. *She stops.* My lord, I must ask you not to be so easy to tell things to while I’m holding a heron.` },
            { say: "You’ve thought about this a good deal.", back: `For nine years. I’ve given less thought to some wars. I was better paid for the wars.` },
            { say: "It suits you. The heron.", back: `Upright, grey, and standing in cold water until somebody makes a mistake. I’ve been called worse by ambassadors. Do hold its feet.` },
          ],
        },
        {
          id: "qingcheng_u1b",
          line: `There’s a bean-curd man called Kui, who has raised his hat to that blind at seven every morning for nine years. He once left a bowl on the step. “For the lady’s hip.”`,
          replies: [
            { say: "Did you eat it?", back: `I had it assayed. Then I ate it. She sent him a note, and complained about the salt, so that he’d know it was really from her. He’s kept the note. He has it up behind the scales.` },
            { say: "Is he in love with her?", back: `He is sixty-six. She is eighty-one, and a blind. *She thinks it over with professional care.* I’ve seen worse matches drawn up by experts.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "An Old Lady’s Elbows",
        start: `The neck first. It’s a very good neck. She has never bowed lower than the occasion called for, and I won’t have her start now.`,
        mid: [`More shoulder on the left. That’s where she keeps her grudges.`, `That’s a wave, my lord, but it’s for hailing ferries. Smaller.`, `Pull the string. ...She scratched her nose. How did you do that?`, `Give her the shawl. She feels the damp.`],
        splendid: `She turned her head and looked at me as though I’d brought mud in. I’ve nothing to add. That’s her.`,
        fair: `The right arm has views of its own. So had she, I always thought. With the lamp behind her, nobody could swear to anything.`,
        poor: `She looks like a heron that has had bad news. We’ll do it at dusk, I think. Late dusk. And we’ll hope for a mist off the harbour.`,
      },
      close: {
        place: STREET,
        pages: [
          `On the Day of the Long-Lived you lie on your back on the floor of an upstairs room in Slipper Street, with five strings between your fingers. Gu Qingcheng lies beside you in her second-best silk with the lodestone on her chest. There’s a narrow bed, a lamp on its cord, and a shelf with two cups. Only one of them is worn.\n\nIn the street a band of three is playing something in honour of old age, a good deal faster than it was written. “Now,” she whispers. Above you, in her chair at the window, the old lady lifts her chin.`,
          `It goes quiet. Then somebody shouts, “There she is!” and the whole street roars.\n\nYou can see nothing but the ceiling and Gu Qingcheng’s lips, counting. Registrar Fan reads an address. He thanks Mistress Hou for the drains, on behalf of forty households. A child yells, “Thank you for the kite!” and beside you the hand with the lodestone jerks, so that overhead the old lady claps her palm to her heart.\n\n“That wasn’t in the plan,” you whisper. “No,” says Gu Qingcheng. Her eyes are running, and she appears to be blaming the dust. “She’s improvising.”`,
          `The bun goes up in a basket. The band moves on to the next old lady. You’re sitting up, picking splinters out of one another, when somebody knocks at the street door: two knocks and a kick.\n\nOn the step stands a very small old woman in a man’s boots, with a tooth missing and both arms scalded pink to the elbow long ago. She has a birdcage with a cabbage in it. She looks past Gu Qingcheng, up the stairs, and sniffs.\n\n“You’ve let that stair go,” she says. “I’m Hou Meilan. I live here.” Across the road, the bean-curd man has slowly taken off his hat.`,
        ],
        ask: "Gu Qingcheng, who has had an answer ready for cardinals, opens her mouth and finds nothing in it. The old woman looks at you instead. “Well?”",
        answers: [
          { label: "“You’re late. There’s soup.”", tone: "neutral", reply: `“I should think there is,” says the old woman, and goes up between the two of you like a person whose stair it is. There’s no soup. There’s a bun the size of a head. You hear a chair scrape. You hear her say, “Who’s this, then?” and after that a laugh like a gull falling down a chimney.\n\nGu Qingcheng has got hold of your sleeve. “My lord,” she says faintly, “I’m being burgled by someone I made up.”` },
          { label: "“Prove it. What’s wrong with the drains?”", tone: "righteous", reply: `“Nothing, now,” says the old woman. “I wrote eleven letters.” She puts her fist on her hip, the left, the bad one, and waits.\n\nBeside you Gu Qingcheng breathes in, as a jeweller does when somebody unwraps a handkerchief. “That is a matter of public record,” she says. “Anyone could have... Come in. Wipe your feet.”\n\n“I’ll wipe ’em when you’ve swept,” says Mistress Hou.` },
          { label: "Take the cabbage and bow her in", tone: "demon", reply: `You carry the birdcage up as though there were a phoenix in it. She approves of that, and gives you her hat as well. “He can stay. You, girl, with your mouth open. Shut the door, you’re letting the harbour in.”\n\nGu Qingcheng shuts it. She stands with her back against it, and you see her begin, in spite of herself, to add up the boots, the tooth and the arms. “I’ve priced a great many impostors,” she murmurs. “None of them ever told me to shut a door.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "The Other Mistress Hou",
      open: {
        place: STREET,
        pages: [
          { by: "1c", say: [
            `“You told her that there was soup,” says Gu Qingcheng. “I’d like it noted that this is how it began.”\n\nNine days have gone by, and there has been soup at five o’clock on every one of them, because the old woman regards it as a term of the lease. The first broker of secrets in nine provinces has been making it, in an apron, out of a book. “She says that it’s thin. She’s perfectly right. Mistress Hou would have said so too, but she’d have put it in a letter.”`,
            `“You asked her about the drains,” says Gu Qingcheng. “I’d like it noted that this is how it began.”\n\nIn nine days the old woman has taken them up in earnest. There’s one on the north side that the letters never mentioned. She has had a flagstone lifted. She has had Registrar Fan down the hole in his good shoes, holding a candle. “He thanked her,” says Gu Qingcheng. “Mistress Hou would have written, my lord. She would never have pointed.”`,
            `“You bowed to her,” says Gu Qingcheng. “I’d like it noted that this is how it began.”\n\nIn nine days the old woman has told the whole street that you’re her nephew, nicely mannered but a disappointment. The bean-curd man has asked about your prospects. Somebody’s aunt has offered a daughter. “For nine years I kept the quietest respectable house in the Metropolis,” says Gu Qingcheng, “and since Tuesday it’s had a nephew.”`,
          ] },
          `That isn’t the worst. The old woman spits melon seeds from the window, and hits things. She has a song about a ferryman, with gestures. She eats fish.\n\n“Mistress Hou,” says Gu Qingcheng, low and shaking, “disapproves of fish.” It takes you a moment to see what’s the matter with her. She kept a lady of principle up there for nine years, and she has come home to find her at the window in her vest, being adored.\n\n“I offered her terms. Forty taels and a cottage. She said, ‘What’d I do in a cottage?’ I asked what she wanted. She said, ‘It’s nice here.’ I have broken ambassadors, my lord. I don’t know what to do with ‘It’s nice here.’”`,
          `The old woman has told her how it was done, quite openly, over a carp. She’d been in the coal-hole under the stairs since the first frost. “I used to watch that window, girl. Lamp out at ten, every night, to the minute. Old women don’t sleep like that. So I thought, there’s nobody up there. There’s a name, and nobody in it.” She picked out a bone. “And there was me, a somebody with no name. Seemed tidy.”\n\nAt the end of the month Registrar Fan is coming to have the widow sign the register, in that well-known hand. The old woman can’t write. “And I don’t want her caught,” says Gu Qingcheng. “I’ve looked for the reason. I’ve been through my papers twice.”`,
        ],
        ask: "Overhead, melon seeds patter on an awning. “Twelve days,” she says. “What do I do with her?”",
        answers: [
          { label: "“Teach her the name. Then it’s hers.”", tone: "righteous", reply: `“I was four months making that hand,” says Gu Qingcheng, like somebody’s mother, and goes up. You listen through the ceiling.\n\n“The brush is not a ladle.” “It’s a daft way to write Hou.” “It’s her way to write Hou.” “Then she was daft.” Nothing, for a bit. “She was in a hurry,” says Gu Qingcheng’s voice. “The first time. The agent was at the door.”\n\nA chair is pulled up. “Show us again, then,” says the old woman.` },
          { label: "“Bandage her wrist. Say that she fell.”", tone: "demon", reply: `Gu Qingcheng looks at you with pure professional love. “On the north stair,” she breathes. “She’d make her mark with the left. Nobody could compare it.” She’s already tearing linen.\n\nThe old woman won’t have it. “I’ve never had a day off sick in my life,” she says, “and I’m not starting with a lie.” Gu Qingcheng comes down and sits on the bottom stair with the bandage in her lap. “She’s stealing a house from a woman who doesn’t exist,” she says, “and she has scruples.” So it will have to be lessons.` },
          { label: "“Ask her what her own name is.”", tone: "neutral", reply: `She hasn’t. You watch it go in. She has examined the boots, the buttons and the vowels, and it hadn’t crossed her mind to ask.\n\nShe goes up. When she comes down again she sits next to you on the stairs, very straight. “It was Nine,” she says. “Where she worked, they numbered them. There was a name before that. She thinks that it may have had a flower in it.” She smooths her apron over her knees. “I shall need a great deal of ink, my lord. And you needn’t look so innocent.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "galena", effort: 2, use: "lead sticks for practice" },
        { kind: "resource", key: "spirit_ink", qty: 3, use: "the widow’s ink, faded brown" },
        { kind: "dish", key: "mist_eel_rice", qty: 3, use: "bribes for the pupil. Fish" },
      ],
      beside: { skill: "scribing", minutes: 20 },
      asides: [
        {
          id: "qingcheng_u2a",
          line: `I’ve trained a score of agents to pass as somebody else. Not one of them ever told me that the part was badly written. “What’s she DO all day, this Hou?” I said that she reads.`,
          replies: [
            { say: "What did she say to that?", back: `“For nine years?” So now there’s a quarrel with a cousin, a weakness for dice, and a week one spring when she went by herself to look at the sea. We wrote it last night. It was past one when we stopped.` },
            { say: "She’s improving it.", back: `Out of all recognition. *She blots a line with some violence.* I’d like it recorded that the sea was my idea.` },
            { say: "You like her.", back: `I like accounts to agree. She’s a figure that won’t come out, and I keep going back to look at her. *Her brush has stopped.* No. That’s a different column. I haven’t ruled that one yet.` },
          ],
        },
        {
          id: "qingcheng_u2b",
          line: `She can’t be left alone with the wicker one. I put it in the wardrobe. She had it out again, and sat it across from her at supper with a small portion. “This is you, this is,” she told me. “All elbows.”`,
          replies: [
            { say: "She has a point.", back: `I’ve been told that my elbows are exquisite. By a duke. He was trying to get past them at the time.` },
            { say: "What did the wicker lady say?", back: `Nothing. It’s her great merit. *She rules a line, very straight.* I’d always supposed that it was mine.` },
          ],
        },
        {
          id: "qingcheng_u2c",
          line: `I came down this morning, and the red silk covers of my ledgers were hanging on a line across the stairs. All nine years. She’d done them in ash and vinegar. I had forgotten that they were that red.`,
          replies: [
            { say: "Did she read the ledgers?", back: `She can’t. She held a page up to the window and said, “You press too hard, girl.” I do. I always have. In twenty years nobody who could read has mentioned it.` },
            { say: "That’s no widow’s trade.", back: `No. She folds a napkin eleven inches, and then three. That’s a great house’s laundry. I knew on the second day. I’m waiting to be told, my lord. I’m finding it extremely difficult.` },
          ],
        },
      ],
      make: {
        kind: "study",
        title: "A Lesson in Being Hou",
        start: `Sit up, both of you. We begin with the down-stroke. It shakes a little, because her hand is cold and she’s too proud to say so.`,
        mid: [`She would never say “ta”. ...She might say “ta”.`, `You’re the registrar, my lord. Look more hopeful.`, `She’s drawn a duck. It’s a good duck. Again, please.`, `Don’t tell her that it’s charming! She’ll do it on purpose!`],
        splendid: `*She tilts the sheet to the light.* I’d have lent money on that signature. I have lent it on worse, and so have three banks.`,
        fair: `It says Hou. It says Hou after a long lunch, but nobody can prove that she didn’t have one.`,
        poor: `It’s a duck again. *She considers it.* I must say it’s become a very confident duck. We may have to bring him round to it.`,
      },
      close: {
        place: STREET,
        pages: [
          `Registrar Fan comes with the register under his arm. He’s twenty-three, and he apologises to a stool. The old woman receives him in Mistress Hou’s shawl with her sleeves pulled down, and she’s magnificent. She asks after his mother. She disapproves of fish at him, at some length, with a bone still on her lip. Gu Qingcheng stands behind the chair with her eyes lowered, as a companion should, and you’re by the stove, being a nephew.\n\nHe finds the page. “And one small thing, madam, there’s a new column. I have to ask if there’s any family. So that the ward would know who to tell.”\n\nNobody has taught her that one. Gu Qingcheng’s hand goes still on the chair-back.`,
          `“Her,” says the old woman, and jerks a thumb over her shoulder.\n\n“Your companion?”\n\n“She’s no companion. She’s rotten company. She’s in at all hours, she’s not eaten, and she sits on that top stair with her shoes in her hand so’s not to wake me. And then she says, ‘You’re late,’ in an old voice. And she says, ‘I know, Auntie, I was kept,’ in her own. ‘There’s soup.’ ‘I’ve eaten.’ Every night. She does the both of them.” She twists round to look. “I was under there from the first frost, girl. I’d nothing to do but listen. I used to tell you goodnight.”`,
          `You can hear the lamp. Registrar Fan, who isn’t a stupid young man, looks at the lady behind the chair. He looks at the wardrobe, from which there sticks out one wicker elbow. Then he takes a great interest in his register.\n\nThe colour has come up from Gu Qingcheng’s collar to the roots of her hair, nine years of it. She doesn’t look at you. The old woman dips the brush, sets her jaw, and signs. Under *Householder* she has put Hou. Under *Family* she has drawn a bird. It’s thin and upright, with a great deal of neck.`,
        ],
        ask: "“Is that... a relation?” says Registrar Fan. Gu Qingcheng can’t speak. They all look at you.",
        answers: [
          { label: "“A niece. On the mother’s side.”", tone: "neutral", reply: `“Niece,” he writes, much relieved, because there’s a box for nieces. On his way out he bows to the stool, and then, after some thought, to the wardrobe.\n\nGu Qingcheng sees him down. She comes back and stands holding the ladle as though somebody had handed it to her in the street. “I was kept,” she says, to nobody much. “There’s soup,” says the old woman. “It’s thin.” And Gu Qingcheng sits down between the two of you and eats it.` },
          { label: "“A heron. It’s a very old family.”", tone: "demon", reply: `“Oh, the *harbour* Herons,” says Registrar Fan. It is possibly the only joke he has ever made in office, and he goes scarlet and writes it down.\n\nWhen he’s gone the old woman slaps the table and laughs until she has to be thumped. Gu Qingcheng thumps her. Her own shoulders are shaking, and it isn’t altogether laughter, and she goes on thumping long after the cough has stopped, quite gently, as if she’d forgotten how one leaves off.` },
          { label: "“It’s what it looks like, Registrar.”", tone: "righteous", reply: `He holds the brush over the page. “My grandmother talks to my grandfather’s coat,” he says at last. “She does him very well.” And beside the bird he writes, in his neat small hand, *Seen and correct*, and he shuts the book.\n\nGu Qingcheng curtsies to him. It’s a full court curtsy, down to the floor, the kind for princes. He walks into the doorframe. “What was that for?” says the old woman. “An honest man,” says Gu Qingcheng. “I wasn’t carrying any change.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "A Death in Slipper Street",
      open: {
        pages: [
          `She comes to you past midnight, without a ledger. “There’s a man going from door to door along the harbour, asking for a laundress. Sixty-eight, scalded to the elbow, one tooth gone. He’s steward to the Duke of Wen.” She doesn’t sit. “He has a paper, and it’s a good one. I’ve had it in my hands. I couldn’t find a fault in it.”\n\nShe says this as a doctor might say that he couldn’t find a pulse.`,
          `Fifty-one years in a duke’s laundry, on a contract that an uncle signed. “For life. That’s the term. She walked out last autumn between the rinse and the wringing, in the gardener’s boots. She told me tonight as if she were owning up to a theft. ‘I took his boots, girl.’”\n\nGu Qingcheng has offered for the paper through three different houses, at three times its worth. The Duke isn’t selling. It’s nothing to do with the money. He has let it be known that people don’t leave. “I was in a house like that once,” she says, and goes to the locked drawer.`,
          `She lays the death notice in front of you, the fourth draft.\n\n“One can’t argue with ‘for life’. I’ve tried since supper. One can only agree with it.” She smooths out a corner. “I costed it for myself, at twenty-five. To be found dead. It’s cheap, it’s quick, and nobody pursues the matter. But it wants a body, and a decent room, and somebody to see to the flowers.” Her voice is perfectly level. “I had nobody to see to the flowers. So I invented a widow instead.”\n\nThen she looks up, and there’s a gleam in it. “We’ve a body now, my lord. She’ll have to lie extremely still. I believe it’s her strongest suit.”`,
        ],
        ask: "She uncaps the ink. “A laundress, taken in by Mistress Hou, out of charity. It wants a line underneath. What does one say?”",
        answers: [
          { label: "“‘She got the stains out.’”", tone: "neutral", reply: `She writes it down without a word, in a plain round hand that you’ve never seen before. Then she sits and looks at it.\n\n“I’ve drafted for an empress,” she says. “I never had one that short.” She blows on the ink. “I should like something like that. In due course. In about fifty years. See to it, would you?”` },
          { label: "“‘No longer at His Grace’s disposal.’”", tone: "demon", reply: `She has to put down the brush. “He’ll read that,” she says. “Aloud. In front of people.” She tries it over, first as a widow would say it, sorrowfully, and then as an old enemy would, and it’s perfect both ways.\n\n“You have a real gift for insult, my lord. It’s a pity that you were born to rank.” And she writes it out fair, with a black border, and adds a very small flourish underneath, like a tongue put out.` },
          { label: "“Ask her. It’s her funeral.”", tone: "righteous", reply: `The old woman gives it the whole of a supper. She’d like to have been taller. She’d like it said that she could whistle. “No,” she decides in the end, with her mouth full. “Put, ‘She had a window.’”\n\nGu Qingcheng writes it down. She goes on bending over the page after it’s dry. “Is it wrong?” says the old woman. “It’s correct,” says Gu Qingcheng. “I’m just checking the spacing.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "ember_thistle", effort: 2, use: "a smoke to make stewards weep" },
        { kind: "resource", key: "frost_opal", effort: 1, use: "so that her hand is cold" },
        { kind: "dish", key: "peach_dumplings", qty: 4, use: "for the mourners" },
      ],
      beside: { skill: "foraging", minutes: 25 },
      asides: [
        {
          id: "qingcheng_u3a",
          line: `She’s choosing her own flowers. She wants the yellow ones. I told her that yellow was vulgar for a death, and she said, “Whose is it?”`,
          replies: [
            { say: "Let her have yellow.", back: `She’s had it since ten this morning. Six barrows. I’ve never before bought flowers without knowing what I’d get for them. One simply hands over the money, my lord. It’s most peculiar.` },
            { say: "Who’s coming?", back: `The street. They’ve been told it’s a poor soul Mistress Hou found in the coal-hole. Kui has been in tears since breakfast. She’s had to go down and comfort him about herself.` },
          ],
        },
        {
          id: "qingcheng_u3b",
          line: `The steward will touch the hand. I would. So it must be cold, and the face veiled, and somebody beside it grieving in earnest. I’ve looked into hired mourners. They’re two coppers an hour, and they overact.`,
          replies: [
            { say: "I’ll grieve.", back: `You’ll carry the front end, and look like a nephew. *She’s picking the thistles very carefully, one by one.* I believe I can manage the other thing. I’ve had some put by.` },
            { say: "Can you cry to order?", back: `Since I was sixteen. One thinks of long division. This will be the first time I’ve wondered about stopping.` },
            { say: "And Mistress Hou?", back: `Will be in the window, in her good shawl, alive. She’s been told to be dignified. She asked if there’d be a speech. God help us, she’s been practising.` },
          ],
        },
      ],
      make: {
        kind: "brew",
        title: "The Funeral Smoke",
        start: `Thistle, resin, and a pinch of something that I won’t name. It has to say “a poor woman’s funeral, kindly meant”, in the back of a steward’s throat.`,
        mid: [`Less. We’re burying her, not curing her.`, `If you must weep, my lord, do it away from the bowl.`, `She wants to smell it. She says it’s lovely. She says that she never had a scent.`, `Stir as though you were sorry.`],
        splendid: `One breath, and I remembered a cat that I had when I was six. *She has turned her back.* Put the lid on. Put the lid on, please.`,
        fair: `It smells of grief, with somebody’s dinner behind it. I believe that’s quite correct. There generally is a dinner.`,
        poor: `It smells like a fire in a hat shop. Well, he’ll weep. He may also call out the bucket men.`,
      },
      close: {
        place: STREET,
        pages: [
          { by: "3o", say: [
            `Slipper Street is yellow from end to end. In the front room, across two stools, stands a plain box, and in the box lies the wicker lady, veiled, in a laundress’s apron, with a frost opal in her glove. *She got the stains out*, says the card on the lid. People keep reading it and going away to blow their noses.\n\nThe steward reads it too, with the smoke in his eyes. He’s a tired man in good shoes. He takes hold of the hand, and lets it go again quickly.`,
            `Slipper Street is yellow from end to end. In the front room, across two stools, stands a plain box, and in the box lies the wicker lady, veiled, in a laundress’s apron, with a frost opal in her glove. The steward, streaming at the eyes, reads the card on the lid. “‘No longer at His Grace’s...’” he says aloud, and stops, and goes slowly red, and nobody in the whole room looks anything but sorry.\n\nHe’s a tired man in good shoes. He takes hold of the hand, and lets it go again quickly.`,
            `Slipper Street is yellow from end to end. In the front room, across two stools, stands a plain box, and in the box lies the wicker lady, veiled, in a laundress’s apron, with a frost opal in her glove. *She had a window*, says the card on the lid. The steward reads it with the smoke in his eyes, and looks round for the window, and finds an old lady in a shawl sitting in it, who gives him a nod.\n\nHe’s a tired man in good shoes. He takes hold of the hand, and lets it go again quickly.`,
          ] },
          `“I’ll need a householder to swear that it’s her,” he says. Mistress Hou rises from her chair, with her sleeves down to her knuckles. “She did my sheets,” she says. “Fifty years she was somebody’s, and four months she was under my stairs, and she’d the best laugh in the street. *I* should know.” It’s not the speech that was written for her.\n\nAt this point Gu Qingcheng is to weep. That was arranged. But she’s begun already. She’s standing with one hand flat on the box, and it’s coming down her face without any noise at all, and she doesn’t seem to know what one does about it. The steward looks away. He unrolls his paper on the lid, writes *Ended* across it, and leaves it lying there. Somebody gives him a dumpling.`,
          `By nightfall it’s only the two of you, in the upstairs room. Mistress Hou has gone to the opera with the bean-curd man, in the gardener’s boots. The wicker lady is back in her chair by the lamp, since the registrar likes to look up and see her.\n\nGu Qingcheng has the steward’s paper on her knee. “I told you that I couldn’t find a fault in it,” she says. “It’s mine, my lord. The old houses send their contracts up to the Citadel to be copied fair. I’d have been nineteen.” She runs a finger under a line. “I wrote ‘for life’ because the form says ‘for life’. I remember being pleased with the spacing.” She folds it once, and once again, and puts it in the stove herself, and watches until it has gone right down.`,
        ],
        ask: "She has taken hold of the lamp-string and hasn’t pulled it. “It’s ten o’clock,” she says, not turning round. “This is where one of us generally says something.”",
        answers: [
          { label: "“You’re late. There’s soup.”", tone: "neutral", reply: `She opens her mouth to do the other half, and it isn’t there. She’s only ever known it by heart.\n\n“I was...” says Gu Qingcheng. She has to begin again. “I was kept,” she says, in nobody’s voice but her own.\n\nThere is soup, as it happens. You put it on at six. She drinks it standing up beside you, holding the bowl in both hands, and doesn’t say one word about the salt. In the chair the wicker lady’s chin has sunk down on her shawl, as if she’d been waiting up, and could nod off now.` },
          { label: "“Leave it lit. She’s still out.”", tone: "righteous", reply: `Nine years, at ten o’clock, to the minute. She lets go of the string.\n\nEleven comes, and half past. The watchman stops under the window, and you can hear him scratching his head. “He’ll say she’s failing,” Gu Qingcheng murmurs. She has taken off her shoes and put them side by side by yours, and her head is on your shoulder, pins and all. “Let him. She’s waiting for somebody.”\n\nIt’s nearly one when the ferryman’s song comes round the corner, with all the gestures, by the sound of it, and the bean-curd man doing the chorus.` },
          { label: "Give the street the old lady’s wave", tone: "demon", reply: `You take the wicker wrist and do it properly: small, and no warmer than the occasion calls for. “Night, missus!” somebody calls from below.\n\nWhile your hand is busy, Gu Qingcheng sits down on the floor, rather suddenly, as you’d put down a heavy bag, and lays her cheek on the wicker knee. It creaks. “Go on waving, my lord,” she says into the shawl. “I’m only resting my eyes.”\n\nSo you do. You wave to a cat, and to the night cart, and to two sailors, who take their caps off. By then she’s fast asleep.` },
        ],
      },
    },
  ],
  thing: {
    name: "The Wicker Widow",
    glyph: "窗",
    look: [
      `She sits at a window of the Abode now: willow and heron plumes in a respectable shawl, with a wrist that still answers to a string. On opera nights she goes back to Slipper Street in a covered chair and does the sitting.`,
      { by: "1o", say: [
        `Gu Qingcheng says goodnight to her in passing. She’s given up doing the answer. She waits a moment, though, in case.`,
        `A kite with a mended tail hangs over the back of the chair. The boy next door sent it back when he outgrew it. He’s been apprenticed to a glazier. He says it was that or prison.`,
        `Pinned inside the shawl is a small yellowed bill: *To one smile, on credit.* It’s never been marked paid. There’s been interest.`,
      ] },
      { by: "3c", say: [
        `There’s a bowl on the sill beside her, for whoever is last in. It’s generally still warm.`,
        `The lamp behind her isn’t on a string any more. It goes out when everybody’s home.`,
        `She has learned to wave to the cat.`,
      ] },
    ],
    lifts: ["scribing"],
    art: "A life-size seated figure of an elderly Chinese widow woven from pale willow withies, jointed at neck, elbows and wrist, with thin white heron-feather hair in a neat bun and a dark respectable silk shawl, sitting very upright in an old chair beside a night window with a lit paper lamp behind her, one wicker hand slightly raised in a small dignified wave; two teacups on a shelf, yellow flowers on the sill, harbour lights far below. Warm lamplight, painterly xianxia illustration, no other people, 16:9.",
  },
  ends: [
    `Gu Qingcheng built a widow out of willow, and a laundress moved into the name. When the Duke’s steward came they buried the wicker one with yellow flowers. That night the Sovereign told her that she was late, and that there was soup.`,
    `Gu Qingcheng built a widow out of willow, and a laundress moved into the name. When the Duke’s steward came they buried the wicker one with yellow flowers. The lamp in Slipper Street burned past ten for the first time in nine years, since somebody was still out.`,
    `Gu Qingcheng built a widow out of willow, and a laundress moved into the name. When the Duke’s steward came they buried the wicker one with yellow flowers. The Sovereign waved to the street from the window for an hour while she slept.`,
  ],
  later: [
    {
      who: "qingcheng",
      talk: {
        id: "qingcheng_ul_kui",
        line: `Mistress Hou has had an offer of marriage. From Kui, in bean curd. He’s pressed the characters into the block. She sent it round to me, my lord, with a bite out of it, and wants to know if the terms are good.`,
        replies: [
          { say: "Are they?", back: `Half a shop, a share in a donkey, and “no fuss about the past”. I’ve read treaties with less in them. I struck out one word. He’d put “obey”. He said he didn’t know why it was there either.` },
          { say: "Does he know who she is?", back: `She told him on the way home from the opera. He said that he’d raised his hat to a blind for nine years, and wasn’t going to be put off by a laundress. *She clears her throat.* I made a note of it. I’ve no idea what I’ll use it for.` },
        ],
      },
    },
    {
      who: "sutang",
      talk: {
        id: "sutang_ul_widow",
        line: `Between you and me, there’s an old lady down in Slipper Street who tells everybody she’s got a niece in a very good position. “In paper,” she says. I nearly swallowed my cup. It’s Lady Gu! Lady Gu’s got an AUNTIE!`,
        replies: [
          { say: "You didn’t hear it from me.", back: `I heard it from HER! For nothing! She gave me a melon and told me to stand up straight. I went back on Thursday. I wasn’t even after anything. Do you think she’d mind if I went Thursdays?` },
          { say: "What does Lady Gu say?", back: `Not a word. But she’s started going home at supper-time. She gets up in the middle of a cipher, she says, “I’m expected,” and you should see her face, Sect Master. I’ve known people come into money and look less pleased.` },
        ],
      },
    },
    {
      who: "qingcheng",
      talk: {
        id: "qingcheng_ul_form",
        line: `I’ve been buying up forms. The blank ones, for service. There are two printers and a monastery. I find that they all still use my spacing. So I’ve drawn up another, and I’m giving it away, which has alarmed the monks.`,
        replies: [
          { say: "What’s different in yours?", back: `One line. Where it said “for life” there’s a box, and you’ve to write a number in it. You’d be surprised, my lord. A great many people, asked to write down the number, can’t look at the other person while they do it.` },
          { say: "Will the great houses use it?", back: `They already do. It’s prettier than the old one, and I had it put about that the Empress liked it. *A very small smile.* They haven’t read it. Nobody reads a form. I ought to know.` },
        ],
      },
    },
  ],
};
