// "Life together" conversations, part C (after her final bond scene / wedding). See docs/COMPANION_FRAMEWORK.md §10,
// docs/STORY_BIBLE.md, src/data/companions/packC.ts, talksC.ts (tier 1) and src/data/domains/courtsB.ts.
//
// Ten more talks per companion for the Ashen Wastes, Velvet Abyss, Upper Citadel, Starfall and Eclipse cast. They
// unlock after the fifth milestone (a wedded domain maiden counts as five), play in order, and rest 24–72 real hours
// between each other. Women: life as the Sovereign's partner, consort or devotee. Men: sworn-brother life.
// Option ids are generated as `${talkId}_${stage}${a|b|c|d}`. New flags are prefixed `${id}_life_` and are checked
// by later life talks. Domain sovereigns (Feng Ling, Ye Mo, Hua Qing, Xing Lan, Chi Yue) use `recruited: false` so
// their talks play whether she keeps her court or comes home to Cloudpeak; the text works either way.
import type { CompanionTalk, TalkStage } from "../../types/companionStory";
import type { DialogueOption, DialogueRequirement } from "../../types/game";

type Tone = DialogueOption["tone"];
type Deltas = NonNullable<DialogueOption["deltas"]>;
interface OptExtra {
  req?: DialogueRequirement;
  setFlag?: string;
  /** Cut away at the explicit moment. */
  fade?: boolean;
}
/** [tone, label, prompt, localReply, localThought, deltas, extra?] */
type Opt = [Tone, string, string, string, string, Deltas, OptExtra?];
/** [narrative, ...options] */
type StageDef = [string, ...Opt[]];

function talk(
  id: string,
  title: string,
  unlock: CompanionTalk["unlock"],
  conclusion: string,
  stages: [StageDef, StageDef, StageDef]
): CompanionTalk {
  const built = stages.map(([narrative, ...opts], si): TalkStage => ({
    narrative,
    options: opts.map(([tone, label, prompt, localReply, localThought, deltas, extra], oi): DialogueOption => ({
      id: `${id}_${si + 1}${"abcdefgh"[oi]}`,
      tone,
      label,
      prompt,
      localReply,
      localThought,
      deltas,
      ...(extra?.req ? { req: extra.req } : {}),
      ...(extra?.setFlag ? { setFlag: extra.setFlag } : {}),
      ...(extra?.fade ? { isFadeToBlack: true } : {}),
    })),
  }));
  return { id, title, kind: "life", unlock, conclusion, stages: [built[0], built[1], built[2]] };
}

export const LIFE_TALKS: Record<string, CompanionTalk[]> = {
  // ===================================================================================
  // DUGU XUE · Corrupted Devotee — sworn to the edge; blunt, possessive, grades love like a bout
  // New flags: duguxue_life_sword_racked / duguxue_life_sword_in_bed (where her sword sleeps),
  // duguxue_life_banner_spliced / duguxue_life_banner_thirds (Feng Ling), duguxue_life_school_open /
  // duguxue_life_school_harsh (the Edge), duguxue_life_clan_head / duguxue_life_clan_ended (the Dugu seal).
  // ===================================================================================
  duguxue: [
    talk(
      "duguxue_life01",
      "Rack or Pillow",
      { minMilestones: 5, restHours: 24, minChapter: 8 },
      "Dugu Xue slept through a night for the first time since she was eleven. Where her sword sleeps from now on is settled.",
      [
        [
          `*Her first night in your chambers as your sworn devotee. She props her nameless sword against the headboard, frowns at it, then lays it flat in the bed between you.* “Terms. I sleep with it. Nineteen years, never slept without a hand on a hilt.” *Her eyes narrow.* “Object, and we fight about it. Now. Naked if you like.”`,
          ["noble", `Keep it. I'll take the other side.`, `Keep it. I'll take the other side of the blade.`, `*She blinks, thrown.* “The other side.” *She pats the hilt as if introducing you.* “Hm. It doesn't snore. You'd better not either.”`, `He didn't fight. Why does that feel like losing a bout I wanted?`, { affection: 2, trust: 2 }],
          ["charm", `The sword gets the wall. I want the middle.`, `The sword gets the wall side. I'm taking the middle, and you.`, `*A short bark of laughter.* “Greedy.” *She shoves the sword to the wall and herself into the middle, all elbows and knees.* “Fine. But if something comes through that door, I'm reaching over you.”`, `He negotiates like he's already won. In bed. Gods.`, { affection: 3 }],
          ["villain", `I'm sharper than it. Put it down.`, `Put it down, Xue. In this bed, I'm the sharpest thing.`, `*She weighs the knife in her hand, and then you, the same way.* “Arrogant.” *She doesn't put it down. She does move it six inches farther away.* “That's the most ground I've given anyone. Ever.”`, `Six inches. He'll want the rest by midsummer. He'll get it.`, { awe: 2, affection: 1 }],
          ["villain", `You're my blade. Blades don't sleep with blades.`, `You're my blade, Xue. Blades don't need to sleep with blades.`, `*Her breath catches.* “Your blade.” *Slowly, she sets the nameless sword on the floor beside the bed, within reach, not touching.* “Then you keep the hand on the hilt tonight. Mine's busy.”`, `His blade. I keep forgetting it doesn't feel like a leash.`, { affection: 3, awe: 2 }, { req: { flag: "duguxue_named_his_blade" } }],
        ],
        [
          `*The middle of the night. You wake because she's awake: sitting bolt upright, hand on the hilt, staring at the door.* “Heard a step.” *Long pause.* “It was a cat.” *Gruff, not looking at you.* “In the Tomb, if you slept deep, you didn't wake up.”`,
          ["intimate", `Lie down. I'll watch till dawn.`, `Lie down. I'll keep watch until dawn. You sleep.`, `*She hesitates, then lies back stiffly, eyes open.* “You'll fall asleep.” *You don't. Somewhere near the fourth bell, she does, one hand fisted in your sleeve.*`, `He watched. He actually watched. I've slept facing the door since the blood trial. Last night I slept facing him.`, { affection: 3, trust: 1 }],
          ["noble", `Teach me the Tomb's watch. We'll split it.`, `Teach me how the Tomb kept watch. We'll split it, half each.`, `*She studies you, then nods.* “Two hours on, two off. Hand on the hilt, not the blade. Count breaths, not stars.” *She settles.* “You take first. I'll check your count.”`, `He wants my rules. Even the ugly ones. Especially the ugly ones.`, { trust: 3 }],
          ["charm", `The cat has been executed. Lie down.`, `The cat has been tried, sentenced and executed. Yan Luo sends his regards. Lie down.`, `*She snorts so hard she has to lie down.* “Idiot.” *But she's laughing into the pillow, and her hand comes off the hilt.* “Poor cat.”`, `He made me laugh at a door. At a door. In the dark.`, { affection: 2, trust: 1 }],
        ],
        [
          `*Dawn. She's asleep at last, sprawled across three-quarters of the bed, and at some point in the night the sword went onto the floor.* *She wakes, sees it there, and stops moving.* “I let go of it.” *She sounds like someone who's dropped a guard in a real fight.*`,
          ["noble", `Leave it. I'll have a rack built by the bed.`, `Leave it there. I'll have a rack built beside the bed. Within reach, never in the way.`, `*She stares at the sword, then at you.* “A rack.” *She cracks a knuckle.* “Close enough to grab.” *A nod.* “Yan Ming will make it. She'll laugh at me the whole time.”`, `A rack by his bed. Mine. I let go and nothing came through the door.`, { trust: 3, affection: 2 }, { setFlag: "duguxue_life_sword_racked" }],
          ["intimate", `You held on to me instead. I noticed.`, `You held on to me instead. I noticed, Xue.`, `*Red climbs her neck.* “Did not.” *She looks at her hand, still fisted in your sleeve, and lets go very slowly.* “...Don't tell Yan Ming. Don't tell anyone. Build me a rack.”`, `I held on to him. Like a hilt. Tomb help me, I'd do it again.`, { affection: 4 }, { setFlag: "duguxue_life_sword_racked" }],
          ["villain", `Pick it up. Never go soft. Not even here.`, `Pick it up. Never go soft, Xue. Not even in my bed.`, `*She grins, slow and fierce, and pulls the sword back up into the sheets.* “Good. I hated it.” *She doesn't quite meet your eyes.* “I liked it. I hated that I liked it. The sword stays.”`, `He wants me sharp. Even here. Then I'll sleep with the edge, beside him.`, { awe: 2, affection: 1, corruption: 2 }, { setFlag: "duguxue_life_sword_in_bed" }],
        ],
      ]
    ),
    talk(
      "duguxue_life02",
      "A New Scale",
      { afterTalk: "duguxue_life01", restHours: 24 },
      "The scale now goes to a hundred. The Arena wall has a new dent, and the outer disciples have learned to knock.",
      [
        [
          `*After drill she kisses you in front of three outer disciples, who flee, then wipes her mouth on her wrist and frowns.* “Seven. Guard dropped on the left.” *She folds her arms.* “The score's broken. We hit ten weeks ago. I need a new scale.”`,
          ["charm", `Out of a hundred. I like long campaigns.`, `Make it out of a hundred. I like long campaigns.`, `*Her grin goes wolfish.* “A hundred.” *She looks you up and down.* “You're at seven. Sloppy. We'll be here for years.” *She says “years” like a threat and a promise.*`, `A hundred. He picked a scale that never ends. Sneaky.`, { affection: 3 }],
          ["villain", `Stop scoring me. Start losing to me.`, `Stop scoring me, Xue, and start losing to me.`, `*Her eyes narrow to slits.* “Losing.” *She plants her feet in the sand.* “Say that again with a sword in your hand.”`, `He wants a fight. He always knows exactly what to say.`, { awe: 2, affection: 1 }],
          ["noble", `Score yourself too. Fair's fair.`, `Then score yourself as well. Fair's fair.`, `*She considers it honestly, which is the alarming part.* “Me? Nine. Maybe eight. I bit you.” *She shrugs.* “Fine. Two ledgers. Yan Luo can audit them.”`, `He wants it even. Even I can live with.`, { trust: 2, affection: 1 }],
        ],
        [
          `*She circles you in the sand, practice sword loose in one hand.* “Rematch. Winner names the stakes.” *Her teeth show.* “I already know what I'll name, so you'd better win.”`,
          ["villain", `I win, you wear the consort silks to dinner.`, `If I win, you wear the consort's silks to dinner. All of them.`, `*She swears by the Tomb, inventively, for nearly a minute.* “Silks.” *She settles into her stance.* “Now I really can't lose.”`, `Silks. In front of Feng Ling. I'd rather die. I'd rather win.`, { affection: 2, awe: 2 }],
          ["charm", `Name it now. I'll lose on purpose.`, `Name the stakes now, and I'll lose on purpose.`, `*She jabs the wooden blade at your chest.* “Don't you dare. You lose on purpose, I'll know, and the stakes go up.” *Pause.* “...They'd go up a lot.”`, `He'd throw the fight for me. I'd never forgive him. I'd think about it all night.`, { affection: 3 }],
          ["noble", `No stakes. Just the fight.`, `No stakes. Just the fight, the way you like it.`, `*She snorts.* “Liar. There are always stakes.” *But she's smiling as she comes at you.*`, `He knows I'll set the stakes anyway. That's the stake.`, { trust: 2 }],
          ["intimate", `Skip the fight. Name it.`, `Skip the fight, Xue. Name it.`, `*She stops mid-step.* “Skip the…” *She looks at the sword, then at you, then throws the sword over her shoulder.* “Fine. Forfeit. Mine.”`, `First forfeit of my life. Best one.`, { affection: 3 }, { req: { affection: 90 } }],
        ],
        [
          `*She disarms you, or you let her, and pins you to the Arena wall with a forearm across your chest. She's breathing hard, sand in her hair, sweat at her throat.* “Mine. Stakes: a rematch. Different kind.” *She kicks the Arena door shut behind her without looking.* “Right here. Door's barred. Object.”`,
          ["intimate", `Then bar it twice.`, `Then bar it twice, Xue.`, `*Her laugh is low and delighted.* “Twice.” *She doesn't let go of you to do it. She finds a way.* *The practice swords clatter down the wall, and she bites your lip, and says against your mouth,* “Guard's still sloppy. Good.”`, `He didn't flinch. He never flinches. I could pin him to every wall in the sect.`, { affection: 4, trust: 1 }, { fade: true }],
          ["villain", `Reverse the pin. My terms now.`, `You left your left side open. Reverse.`, `*Before she can blink you've turned the pin, and she's the one against the wall, eyes wide, laughing breathlessly.* “Cheat.” *She hooks a leg around yours.* “Your terms, then. Make them good, Sovereign.”`, `He reversed me in a heartbeat. I should be furious. I'm not.`, { awe: 2, affection: 3 }, { fade: true }],
          ["noble", `The bathhouse. Then grade me properly.`, `The bathhouse. Hot water, then you can grade me properly.`, `*She considers this with the gravity of a battle plan.* “Hot water. Then grading.” *She grabs your wrist and drags you there at a run, and the outer disciples on the stair throw themselves flat.*`, `He wants me clean before he ruins me. Fine. Efficient.`, { affection: 3, trust: 1 }],
        ],
      ]
    ),
    talk(
      "duguxue_life03",
      "Two Halves of a Banner Pole",
      { afterTalk: "duguxue_life02", restHours: 36 },
      "Feng Ling has her answer from Dugu Xue. Whatever it was, the Ashen Wastes will be talking about it for a season.",
      [
        [
          `*A courier from the Ashen Wastes delivers a long parcel: the two halves of the banner pole Dugu Xue cut years ago, bound with red cord, and a note in Feng Ling's enormous, shaky hand.* *Dugu Xue reads it aloud, flat.* “'Still got them. Still want you. As a captain, or as a sister in the Sovereign's house, his choice.'” *She crushes the note.* “She's taunting me.”`,
          ["charm", `She's courting you. Badly. Like a siege.`, `She's courting you, Xue. Badly. Like a siege, with drums.`, `*She stares at the crumpled note.* “Courting.” *Her ears go red.* “She's thirty-five and she writes like a child.” *She smooths the note out again, very carefully.*`, `Courting. Me. With my own broken pole. That's... annoyingly good.`, { affection: 2 }],
          ["noble", `She's offering an alliance. Read it again.`, `She's offering an alliance. Read it again, slower.`, `*She does, lips moving.* “...Sister.” *She chews it.* “The Wastes don't use that word lightly. Sister means you share the last ration.”`, `He reads people like maps. Feng Ling's map has a road to me on it.`, { trust: 2 }],
          ["villain", `She wants my right hand. You hold it.`, `She wants my right hand. You already hold it. Let her want.`, `*A slow, satisfied grin.* “Let her want.” *She props the two halves against the wall like trophies.* “I'll hang these over our bed. She can visit them.”`, `He likes it when they want what's mine. So do I.`, { affection: 2, awe: 1 }],
          ["noble", `She's sworn to me now. So are you. Talk to her.`, `She's sworn to me by pact now, Xue, and so are you. Talk to her.`, `*She goes quiet.* “Same oath, different sword.” *She turns a half of the pole in her hands.* “...Fine. I'll talk. With the flat of my blade, first.”`, `Two women sworn to one man and one war. The Tomb never taught me what that's called.`, { trust: 3 }, { req: { flag: "pact_fengling" } }],
        ],
        [
          `*She paces the length of the room, banner pole halves in either hand like twin sabres.* “Sister. Captain. Ha.” *She stops dead.* “When we march, who stands at your right hand? Her twelve banners or my one sword? Say it now so I know who to cut.”`,
          ["noble", `Both. Right and left. I'm not choosing.`, `Both of you. Right hand and left. I'm not choosing between you.`, `*She glares.* “Coward.” *Pause.* “Clever coward. She'll take the right because it's grander, and I'll take the left because that's where you drop your guard.”`, `He gave me the side that matters. He knows I know.`, { trust: 2, affection: 1 }],
          ["villain", `Whoever is still standing after the next war.`, `Whoever is still standing at the end of the next war.`, `*Her eyes light up like a forge mouth.* “Now that's terms.” *She grins.* “She has twelve thousand soldiers. I have one sword.” *She sounds delighted with the odds.*`, `He set us against each other like a pair of dogs. I'm going to win.`, { awe: 3, corruption: 1 }],
          ["intimate", `You. Always. She'll get over it.`, `You. Always you, Xue. She'll get over it.`, `*She stops pacing.* “Always.” *She sets the pole halves down, slowly.* “...Don't say that where she can hear. She'd cry. Then she'd declare war. I'd have to win it.”`, `Always. He said always. I'm going to be unbearable about this.`, { affection: 3, jealousy: -2 }],
        ],
        [
          `*She picks up the two halves of the pole and holds them end to end.* “Fine. I'll answer her.” *She looks at you.* “How?”`,
          ["noble", `Splice it whole. Send it back. Sign together.`, `Have Yan Ming splice it whole, send it back, and sign the note together.`, `*She stares at the join for the length of a clean parry.* “Whole.” *She nods once.* “Yan Ming'll do it in a night and lecture me for a week.” *She picks up a brush, badly.* “I'll write 'sister.' Once. Don't watch.”`, `One pole. Two names. The Wastes will think I've gone soft. Let them try me.`, { trust: 3, affection: 2 }, { setFlag: "duguxue_life_banner_spliced" }],
          ["villain", `Cut it in thirds. Send her one.`, `Cut it in thirds and send her one. Let her guess what that means.`, `*Her laugh is pure delight.* *One clean stroke, and there are three pieces.* “One for her. One for me. One for you, to remind you what happens to people who make me choose.”`, `War, but fond. The best kind. Feng Ling will frame it.`, { affection: 2, awe: 2 }, { setFlag: "duguxue_life_banner_thirds" }],
          ["charm", `Challenge her. Loser pours the wine.`, `Challenge her to a duel. Loser pours the wine for a year.`, `*She's already writing, tongue between her teeth.* “Loser pours. Winner... sits at his right hand at the feast.” *She looks up.* “You'll have to watch. All of it.”`, `A duel with the War-Queen for a seat by him. My life used to be so boring.`, { affection: 3 }],
        ],
      ]
    ),
    talk(
      "duguxue_life04",
      "The School of the Edge",
      { afterTalk: "duguxue_life03", restHours: 48, minChapter: 8 },
      "Dugu Xue has a weed-choked courtyard, a carved gate and a school with two rules. Students are already arriving from the Wastes and the Abyss.",
      [
        [
          `*She drags you behind the Celestial Martial Arena to an empty courtyard full of weeds up to the knee, and stamps on the flagstones.* “This. I want it.” *She's never asked for anything before; it comes out like a challenge.* “A school. Mine. Not a Tomb. Nobody dies to graduate.”`,
          ["noble", `It's yours. What will you teach?`, `It's yours, Xue. What will you teach?`, `*She opens her mouth, closes it.* “...Swords.” *Long pause.* “And not dying. Mostly not dying. I'll work out the rest.”`, `He said yes before I finished asking. I'd prepared a whole fight.`, { trust: 2, affection: 2 }],
          ["villain", `A school that forges blades for my war? Done.`, `A school that forges blades for my war against Heaven? Done.`, `*Her grin is all edge.* “Blades for the sky.” *She draws a line in the dust with her toe.* “They'll be the best. I'll make sure.”`, `My students, his war. I like how that fits in the hand.`, { awe: 2, corruption: 1 }],
          ["charm", `Will there be uniforms? Say black.`, `Will there be uniforms? Please say black.`, `*She looks horrified, then thoughtful.* “Black hides blood.” *She nods slowly.* “Black. With a red cord. Yan Ming will make the buckles. You're paying.”`, `He makes everything a joke and then pays for it. Who does that?`, { affection: 2 }],
          ["noble", `For the children who walked out of the Tomb?`, `For the hundred children who walked out of the Tomb this spring?`, `*She laughs, short, and then doesn’t.* “They've got nowhere to put their hands.” *She looks at hers.* “I know what that's like. Yes. For them first.”`, `He remembered them. He always remembers the ones I'd forget to say out loud.`, { trust: 3, affection: 2 }, { req: { flag: "duguxue_tomb_opened" } }],
        ],
        [
          `*She scratches rules into the dust with the point of her sword.* “First rule. Nobody fights to the death.” *She stops.* “Second rule…” *She stares at the dust until the sword-point starts to drift.* “I don't know the second rule. The Tomb only ever had one.”`,
          ["noble", `Second rule: everyone eats after training.`, `Second rule: everyone eats after training. Tie Shan's rule.`, `*She snorts and carves it.* “Everyone eats.” *She looks at it.* “That's... a real rule. Uncle Shan will cry into his stew.”`, `Two rules. Not dying and eating. I could've used that school.`, { trust: 2, affection: 2 }],
          ["villain", `The strong teach. The weak learn fast.`, `Second rule: the strong teach, and the weak learn fast.`, `*She carves it in hard, clean strokes.* “Learn fast.” *She nods.* “Fair. Not a Tomb. A whetstone.”`, `He'd make a terrifying headmaster. I'll be worse.`, { awe: 2, corruption: 2 }],
          ["intimate", `Second rule: the headmistress answers only to me.`, `Second rule: the headmistress answers to no one but me.`, `*She raises an eyebrow.* “That's a rule about you, not the school.” *She carves it anyway, small, in the corner.* “Fine. Private rule.”`, `He wants to be my only master. I let him. That's the strange part.`, { affection: 3 }],
          ["villain", `Second rule: elders take the trial first.`, `Second rule: any elder who teaches here takes the trial first.`, `*Her laugh is low and horrible and fond.* “The Dugu way, turned upside down.” *She carves it deep.* “They'll line up to teach. Then they'll read the rule.”`, `The elders went in. One came out. He'd want this rule. So do I.`, { awe: 3, corruption: 2, demon: 1 }, { req: { flag: "duguxue_elders_entombed" } }],
        ],
        [
          `*She stands in the middle of the weeds as if the courtyard were already full.* “They'll come. Wastes orphans. Abyss duellists who heard Yan Luo let me spar him twice.” *She turns.* “What kind of school is it, Sovereign? Say it, and I'll carve it over the gate.”`,
          ["noble", `“The Edge Protects.”`, `Carve “The Edge Protects.”`, `*She tests it under her breath.* “Protects.” *She nods once.* “Like you did at the blood-trial camp. Fighting all night and never once to kill.” *She lifts her chisel.* “Good. Dull. Right.”`, `A school that protects. From me. Who'd have thought.`, { trust: 3, affection: 1, righteous: 1 }, { setFlag: "duguxue_life_school_open" }],
          ["villain", `“The Edge Chooses.” Only the worthy stay.`, `Carve “The Edge Chooses.” Only the worthy stay.`, `*Her eyes gleam.* “Chooses.” *She carves it deep enough to last ten thousand years.* “They'll fight to get in and fight harder to stay. Nobody dies. Everybody bleeds.”`, `Not a Tomb. Not a nursery. A forge with teeth.`, { awe: 3, corruption: 3, demon: 1 }, { setFlag: "duguxue_life_school_harsh" }],
          ["charm", `“Dugu Xue Was Right.” Like the wall bet.`, `Carve “Dugu Xue Was Right.” You won the wall bet; collect.`, `*She laughs until she has to sit in the weeds.* “Over the gate.” *She wipes her eyes.* “I'm doing it. In gold. Yan Ming will charge you double.”`, `Over the gate. Forever. He's an idiot and I'm keeping him.`, { affection: 3 }, { setFlag: "duguxue_life_school_open" }],
        ],
      ]
    ),
    talk(
      "duguxue_life05",
      "The Iron Seal",
      { afterTalk: "duguxue_life04", restHours: 48 },
      "An old man in Dugu grey brought an iron seal to Cloudpeak. What Dugu Xue does with her blood now is decided.",
      [
        [
          `*An old man waits at the Grand Mountain Gate in Dugu grey, white-haired, a black lacquer box in his hands.* *Dugu Xue sees him from the wall and goes still as a blade at the top of its draw.* “Elder Dugu Han.” *Her voice is flat.* “He held the Tomb's door shut the year I went in.”`,
          ["noble", `Hear him out. Then decide.`, `Hear him out first, Xue. Then decide.`, `*Her jaw works.* “Hear him.” *She takes a breath that sounds like it hurts.* “Fine. From the wall. With my sword drawn.”`, `He wants me to listen before I cut. I hate that it's right.`, { trust: 2 }],
          ["villain", `Let him wait a day. Then another.`, `Let him stand at the gate. A day. Then another.`, `*Something cold and pleased settles in her face.* “He made a hundred children wait in the dark.” *She sits on the parapet, legs swinging.* “He can wait in the sun.”`, `Waiting. The oldest Dugu punishment. He knew that without me saying.`, { awe: 2, corruption: 1 }],
          ["intimate", `Stand with me. I'll speak first.`, `Stand with me. I'll do the talking first, if you want.`, `*She doesn't answer. She just moves half a step closer, until your shoulders touch.* “First. Then I'll decide if I talk at all.”`, `He stands where the door was. Between me and it. Again.`, { affection: 3 }],
          ["villain", `That's the one who walked out. He's found his voice.`, `That's the one elder who walked out of the Tomb. It seems he's found his voice.`, `*Her smile is a terrible, lovely thing.* “The one who came out.” *She tilts her head.* “He hasn't said a word in a season. He walked a thousand li to say it to me.” *She stands.* “Let's hear what the Tomb taught him.”`, `The Tomb finally made an elder kneel. I want to watch.`, { awe: 3, demon: 1 }, { req: { flag: "duguxue_elders_entombed" } }],
        ],
        [
          `*He kneels in the courtyard and opens the box: the Dugu clan seal, black iron, older than the Tomb.* “The clan has no head,” he says. “The elders who remain ask Dugu Xue to take it.” *She laughs, short and ugly.* “They want me to own the Tomb.”`,
          ["noble", `Take it. Then close the Tomb by law.`, `Take the seal. Then close the Tomb by clan law, forever.`, `*She stares at the iron.* “By law.” *Slowly, she reaches out and lifts it.* “Heavy.” *She looks at the elder.* “First order: the door stays open. Write it down.”`, `My first order as head of the clan that tried to kill me: open the door. Ha.`, { trust: 3, righteous: 2 }],
          ["villain", `Take it. Make the Dugu kneel to Cloudpeak.`, `Take it, and make the Dugu clan kneel to Cloudpeak.`, `*Her eyes glitter.* “Kneel.” *She weighs the seal.* “A whole clan of swords, pointed where you point.” *She smiles at the old man.* “You heard the Sovereign.”`, `A clan for his war. They made me a weapon. Now they're mine.`, { awe: 3, corruption: 2, demon: 1 }],
          ["charm", `It'd make a fine paperweight.`, `Iron, heavy, flat. It'd make a fine paperweight.`, `*Her laugh cracks out of her before she can stop it.* *The old man looks scandalised.* *She takes the seal and drops it on the nearest table with a thud.* “Paperweight. Perfect.”`, `Two hundred years of terror, and he made it furniture. I could kiss him.`, { affection: 3 }],
          ["noble", `Make the clan the Edge's first patron.`, `Make the clan the Edge's first patron. Their gold, your rules.`, `*She thinks about it like a long combination.* “Their gold. My students. Nobody dies.” *She grins.* “They'll hate it. They'll pay anyway. I'm their head.”`, `The Tomb pays for the school that undoes it. He thinks in circles. Sharp ones.`, { trust: 3, affection: 1 }, { req: { flag: "duguxue_life_school_open" } }],
        ],
        [
          `*Evening. The old man has gone to the guesthouse. She sits on your bed with the iron seal in her lap, turning it over and over.* “He asked forgiveness. I didn't give it. He said he'd wait.” *She frowns at the seal.* “What do I do with a man who'll wait?”`,
          ["noble", `Let him tend the graves. Keep the seal.`, `Keep the seal. Let him tend the ninety-nine graves while he waits.`, `*She's quiet.* “Tend them.” *She nods slowly.* “Every day. Every name. Until he knows them better than his own.” *She sets the seal on the shelf beside her sword rack.* “Head of the Dugu. Tomb take me.”`, `Head of my clan. I'll make it a clan nobody has to survive.`, { trust: 3, affection: 2, righteous: 1 }, { setFlag: "duguxue_life_clan_head" }],
          ["villain", `Melt the seal. The Dugu end with you.`, `Melt the seal, Xue. The Dugu end with you.`, `*She turns the seal over twice, reading the clan mark the way you'd read an old scar.* *Then she gets up, walks to the brazier, and drops it in.* “Ends with me.” *She watches it glow.* “Good. Let Heaven find another clan to feed on.”`, `The last Dugu. I like the sound of that better than the first.`, { awe: 2, corruption: 2 }, { setFlag: "duguxue_life_clan_ended" }],
          ["intimate", `Forgiveness isn't owed. Waiting is his.`, `You don't owe him forgiveness. The waiting is his to do, not yours.`, `*She lets out a breath.* “His.” *She puts the seal under the bed, out of sight, and lies back against you.* “Then I'm not thinking about it tonight. You're distracting me.”`, `Not mine to carry. He took it off my hands like a bad blade.`, { affection: 3, trust: 2 }],
        ],
      ]
    ),
    talk(
      "duguxue_life06",
      "The Purest Blade",
      { afterTalk: "duguxue_life05", restHours: 36, minChapter: 9 },
      "Dugu Xue has crossed swords with the Tribunal's purest blade. She's decided where she stands, and she wants it known.",
      [
        [
          `*Word comes down from the Upper Citadel: the Tribunal's purest blade, Shen Yi, cut through a Cloud Legion square without bloodying her white robes.* *Dugu Xue reads the report three times, then begins sharpening her sword with alarming energy.* “Purest blade. Purest.” *Scrape.* “I want her.”`,
          ["charm", `To fight or to court? Be specific.`, `To fight her or to court her? Be specific, Xue.`, `*The whetstone stops.* “Fight.” *Pause.* “Obviously fight.” *Pause.* “She has very good posture.”`, `Shut up, heart. It's about the sword.`, { affection: 3 }],
          ["noble", `She'll be a guest here. Ask politely.`, `If she comes to Cloudpeak, she's a guest. Ask her politely.`, `*She groans.* “Politely.” *She practises a bow at the wall. It looks like a threat.* “Like that?”`, `He wants me to bow to her. For a bout I'll bow to anyone.`, { trust: 2 }],
          ["villain", `Then break her purity. Bout by bout.`, `Then break that purity, Xue. One bout at a time.`, `*A slow grin.* “One bout at a time.” *She tests the edge with her thumb.* “Not one drop on those white robes, they say. I'll draw the first line. Then you can draw the second.”`, `Pure things break so nicely. He knows. He's watched me.`, { awe: 2, corruption: 1 }],
        ],
        [
          `*The bout at last, in the Arena: Dugu Xue against Shen Yi, a ceremonial salute against no salute at all. It goes forty passes. When it ends, Shen Yi bows. Dugu Xue doesn't.* *She limps over to you, bleeding, delighted.* “She apologised before every cut. Every cut! Who does that?”`,
          ["noble", `Someone taught that swords need permission.`, `Someone raised to believe a sword needs permission.`, `*She sobers a little.* “Permission.” *She looks back at the white figure across the sand.* “The Tomb taught us the opposite. Two broken schools.” *A grudging nod.* “She's good. Don't tell her.”`, `She was raised for one master, like me. She walked out, like me.`, { trust: 2, affection: 1 }],
          ["charm", `You liked it. You're blushing.`, `You liked it. You're blushing, Xue.`, `*She punches your shoulder, hard.* “Bleeding. That's blood.” *She is very definitely blushing.* “She said 'forgive this one' and then nearly took my ear off. It was... very rude. Very good.”`, `Polite AND lethal. That's unfair. Why is that so unfair?`, { affection: 3 }],
          ["villain", `Teach her to stop apologising.`, `Teach her to stop apologising. That's your next bout.`, `*Her eyes gleam.* “Teach her to cut without asking.” *She looks across the sand at Shen Yi, who's straightening her sleeves.* “She'd be terrifying. I want to see it.”`, `Corrupt the fairy. He gives the best assignments.`, { awe: 2, corruption: 1 }],
          ["intimate", `You're both mine. You'll share the yard.`, `You're both mine, Xue. You'll have to share the yard.`, `*She grimaces.* “Share.” *She looks at Shen Yi, then at you.* “...She bows to you at breakfast like you're a temple. I'll bow like you're a wall.” *A crooked grin.* “You'll know which one means more.”`, `Two swords in his house. Mine's the one that doesn't ask.`, { affection: 2, awe: 1 }, { req: { flag: "bond_shenyi_complete" } }],
        ],
        [
          `*Afterward she sits on the Arena wall with a gourd, watching Shen Yi's white robes vanish up the path.* “She's better at the forms. I'm better at the end.” *She doesn't look at you.* “When we climb to the top of the sky and she's there too, where am I?”`,
          ["noble", `Where you always are. Beside me.`, `Where you've always been, Xue. Beside me.`, `*She lets out a breath she'd been holding since the first pass.* “Beside.” *She hands you the gourd.* “Say it every time someone new shows up. I'll pretend I don't need it.”`, `He never changes the answer. That's what makes it an answer.`, { trust: 3, affection: 2 }],
          ["villain", `Ahead of us both. You go first.`, `Ahead of all of us. You go first. She guards the back.`, `*Her grin returns, ferocious.* “First.” *She stands on the wall, arms wide, gourd swinging.* “Let the fairy guard the rear. I'll be in Heaven's teeth.”`, `First into the sky. Nobody gets that place but me.`, { awe: 2, affection: 2, corruption: 2 }],
          ["intimate", `In my bed, sulking about her footwork.`, `In my bed tonight, sulking about her footwork.`, `*She snorts gourd-wine through her nose.* “I don't sulk.” *She does, later, at length, and demonstrates the footwork twice against the bedpost.*`, `He knows exactly what I'd be doing. It's humiliating. Come here.`, { affection: 3 }],
          ["noble", `Same as with Feng Ling. You share, and win.`, `Same as with Feng Ling's banner. You share it, and you still win.`, `*She laughs, short.* “Splice the fairy to the pole?” *She considers.* “...She'd make a good banner. Fine. I'll send her a gourd. Not this one.”`, `I spliced one rival. I can splice two. I'm getting soft. Sharp-soft.`, { trust: 3 }, { req: { flag: "duguxue_life_banner_spliced" } }],
          ["villain", `Send her the third piece of the pole.`, `Send her the last third of Feng Ling's pole. She'll understand.`, `*Dugu Xue cackles.* “The third piece!” *She's already wrapping it.* “One for the War-Queen, one for me, one for the fairy. Rivals in thirds.” *She grins at you.* “You keep the splinters.”`, `Three pieces, three rivals, one man. The Tomb would call that a fair fight.`, { affection: 2, awe: 2 }, { req: { flag: "duguxue_life_banner_thirds" } }],
        ],
      ]
    ),
    talk(
      "duguxue_life07",
      "Real Blood",
      { afterTalk: "duguxue_life06", restHours: 48 },
      "You held back on Dugu Xue once. She has made sure, in her own way, that you never will again.",
      [
        [
          `*Morning bout. You're tired from a night in the Shadow Intelligence Hall, and you let a cut through. Her real blade opens your forearm, and she stops dead, staring at the blood.* “You held back.” *Her voice is flat and furious.* “You held back on me. Like I'm a disciple.”`,
          ["noble", `I was tired. That's all.`, `I was tired, Xue. That's all it was.`, `*She doesn't believe a word.* “Tired.” *She sheathes with a crack.* “Then don't fight me tired. I'm not a chore.” *She walks off, leaving drops of your blood on the sand.*`, `Tired. He'd rather bleed than tell me what's in his head.`, { affection: -1, trust: 2 }],
          ["villain", `I wanted to see if you'd stop. You did.`, `I wanted to know whether you'd stop. You did.`, `*Her face goes white, then red.* “A test.” *She wipes your blood off her edge with her thumb.* “Don't test me with your own arm, Sovereign. I'll pass every time, and I'll hate you for it.”`, `He cut himself on my sword to see if I loved him. Bastard. Yes.`, { awe: 2, affection: -1 }],
          ["intimate", `I was thinking about you, not the sword.`, `I was thinking about you. Not the sword.`, `*For a moment she looks almost pleased. Then her eyes narrow.* “Worse!” *She jabs a finger at the cut.* “Think about me AFTER. During, you think about the sword. That's the order!”`, `He was thinking about me. In a bout. Idiot. Mine. Idiot.`, { affection: 2 }],
        ],
        [
          `*She doesn't speak to you the rest of the day. At dinner she sits at the far end of the table beside Tie Shan, who passes you a look and a second bowl of stew.* *At night her door is barred. When you knock, her sword knocks twice on the inside: Tie Shan's code. Go away.*`,
          ["noble", `Knock back. Twice. Then wait.`, `Knock back, twice, gently. Then wait as long as it takes.`, `*Silence. You sit down against the door.* *Near midnight, the bar scrapes.*`, `He waited. Like the old man waits. No. Not like that. Like someone who's staying.`, { trust: 3 }],
          ["charm", `Slide a jar of sorghum under the door.`, `Slide a small jar of sorghum spirit under the door.`, `*A pause. The jar disappears.* *A longer pause.* *The jar comes back, empty, with a note scratched on the label: “Not enough.”*`, `He's bribing me. It's working. I hate that it's working.`, { affection: 2 }],
          ["villain", `Cut the bar. You barred a door in my house.`, `Cut the bar. Nobody bars a door against me in my own house.`, `*One stroke through the gap. The bar falls in two pieces.* *She's standing just inside, sword half-drawn, furious and, you can see it, impressed.* “You cut my door.”`, `He cut through. Of course he did. He always comes through.`, { awe: 3, affection: 1 }],
          ["intimate", `Bring her sword from the rack by our bed.`, `Bring her sword from the rack beside your bed, and hold it out at the door.`, `*The bar scrapes almost at once. She looks at her own sword in your hands.* “You brought it.” *Her voice cracks on it.* “From our rack.”`, `He carried my blade to me like an apology. He knows what it means. He always knows.`, { affection: 3, trust: 2 }, { req: { flag: "duguxue_life_sword_racked" } }],
        ],
        [
          `*The door opens. She's in a thin under-robe, a bandage on her knuckles from punching a training post until it split.* “Never hold back on me.” *She grabs your collar.* “Not with a sword. Not with anything. Say it, and I'll let you in. Lie, and I'll know.”`,
          ["intimate", `Never. Not with anything.`, `Never, Xue. Not with anything.`, `*She studies your face for the lie, and doesn't find it.* “Good.” *She hauls you in by the collar and bars the door behind you with what's left of the bar.* “Then don't hold back now.”`, `He said it in his own voice. That's the only oath I want.`, { affection: 4, trust: 2 }, { fade: true }],
          ["villain", `Then don't you hold back either.`, `I won't. And neither will you. Ever.`, `*Her grin flashes in the dark.* “Me? I never do.” *She pulls you through the door so hard your shoulder hits the frame, and she kisses the cut on your arm, and then she doesn't hold back at all.*`, `He wants all of it. Teeth too. Good. I've got plenty.`, { awe: 2, affection: 3, corruption: 1 }, { fade: true }],
          ["noble", `I promise. And I'm sorry.`, `I promise. And I'm sorry, Xue.`, `*She blinks hard, furious at her eyes.* “Sorry.” *She lets go of your collar and smooths it flat, awkwardly.* “Nobody says that in the Tomb.” *She steps aside to let you in.* “Say it again tomorrow. I'll have a better answer.”`, `He apologised. To me. I don't know where to put my hands.`, { trust: 3, affection: 2 }],
        ],
      ]
    ),
    talk(
      "duguxue_life08",
      "Nobody Turns on You Twice",
      { afterTalk: "duguxue_life07", restHours: 48, minChapter: 11 },
      "Dugu Xue knows now what your first disciples did. She has decided that nobody will do it twice while she's breathing.",
      [
        [
          `*After the Starfall Court, Dugu Xue finds you on the wall. She's heard all of it: {fullName}, the erased name, the disciples turned against you, Cloudpeak burning the first time.* “Your own disciples.” *Her knuckles are white on the hilt.* “Which ones. Names.”`,
          ["noble", `They're ten thousand years dead, Xue.`, `They're ten thousand years dead, Xue. There's no one left to cut.`, `*She stares at the ridge as if it might still be burning.* “Dead.” *She doesn't let go of the hilt.* “Then I'll be angry at the ground they're buried in.”`, `He talks about it like weather again. Somebody has to be furious. I volunteer.`, { trust: 2, affection: 1 }],
          ["villain", `Every one paid. Heaven still owes.`, `Every one of them paid. Heaven still owes me.`, `*Her eyes narrow to slits.* “Heaven owes.” *She draws the sword an inch, then sheathes it.* “Good. A debt I can collect. With interest.”`, `He keeps a ledger like Yan Luo. I'll be the collector.`, { awe: 2, corruption: 1 }],
          ["intimate", `Why? Want to avenge a dead man?`, `Why, Xue? Do you want to avenge a dead man?`, `*She rounds on you.* “He's not dead. He's standing here, stupid.” *She grabs your sleeve.* “{fullName}, the Sovereign, whatever you call yourself in bed. Same man. Mine.”`, `Ten thousand years and he's still here. That makes him mine twice.`, { affection: 3 }],
          ["noble", `The first one grew old holding my sleeve.`, `The first of them grew old in an hour, holding my sleeve.`, `*Her thumb runs along an edge that isn’t there.* “You let Cang go.” *Not a question.* “I'd have taken his head.” *She lets go of the hilt.* “...You're better at this than me. Don't tell anyone.”`, `He forgave the one who burned him. I'll never understand it. I'll guard it.`, { trust: 3 }, { req: { flag: "cang_released" } }],
          ["villain", `I already ate the first one's years.`, `I already took back every year the first one stole.`, `*Her grin is slow and savage.* “Ate them.” *She touches your chest as if she might feel ten thousand years in there.* “Good. Next time, save me a bite.”`, `He devoured his betrayer. I've never wanted him more.`, { awe: 3, corruption: 2 }, { req: { flag: "cang_devoured" } }],
        ],
        [
          `*She sits on the parapet, boots dangling over the drop.* “Disciples. Students. People who called you master and then held the torches.” *She looks at her own hands.* “I'm starting a school. What if mine turn on me?”`,
          ["noble", `Teach them why, not just how.`, `Teach them why they fight, not only how.`, `*She frowns.* “Why.” *She tests the word like an unfamiliar grip.* “The Tomb never told us why. Maybe that's why we killed each other.” *A nod.* “Why first. Then how.”`, `He's giving me the lesson he paid ten thousand years for. I'll use it.`, { trust: 3 }],
          ["villain", `Then you'll know who to cut. As I did.`, `Then you'll know exactly who to cut. As I did, eventually.`, `*She laughs, not quite happily.* “Eventually.” *She pats the hilt.* “I'm faster than you were. I won't need ten thousand years.”`, `Cut the traitors early. Tomb lesson. Turns out it's his too.`, { awe: 2, corruption: 1 }],
          ["intimate", `Then you come home, and we start again.`, `Then you come home to me, and we start again. I've done it before.`, `*She looks at you sideways.* “Start again.” *She leans her head on your shoulder, which she has never done on a wall in daylight.* “You make it sound like breakfast.”`, `He started over from ashes. I can start over from a bad class.`, { affection: 3 }],
          ["villain", `“The Edge Chooses.” It'll choose loyal ones.`, `“The Edge Chooses,” Xue. It'll choose the loyal ones.`, `*Her grin returns.* “It chooses.” *She thinks of the carved gate.* “And anyone who'd hold a torch to your door won't make it past the first winter.”`, `My gate, my rules. No torches.`, { awe: 3 }, { req: { flag: "duguxue_life_school_harsh" } }],
          ["noble", `“The Edge Protects.” Them too. From you.`, `“The Edge Protects,” Xue. Them too. Even from you, on a bad day.`, `*She's silent.* “From me.” *Slowly, she nods.* “Yes. That's the rule I'd have wanted, at eleven.” *She bumps your shoulder.* “Fine. I'll be a good teacher. Disgusting.”`, `Protect them from me. He's right, and I'm not even angry.`, { trust: 3, affection: 1 }, { req: { flag: "duguxue_life_school_open" } }],
        ],
        [
          `*She stands on the parapet and draws her sword, then lays it across her palms the way Shen Yi does, awkwardly, as if it might bite her.* “Nobody turns on you twice. Not while I'm breathing.” *She glares.* “Swear-thing. Again. Make it count.”`,
          ["noble", `I believe you. I don't need an oath.`, `I believe you, Xue. I don't need an oath for it.`, `*She lowers the sword slowly.* “No oath.” *She looks at it.* “Then I'll just do it. Every day. That's better than words anyway.”`, `He trusts me without the blood. That's the scariest oath there is.`, { trust: 4 }],
          ["villain", `Swear it in blood. You enjoy that.`, `Swear it in blood. You know you enjoy that.`, `*She grins and drags the edge across her palm without blinking, then holds out her hand.* “Yours too.” *Your blood meets hers on the parapet stones.* “Now it counts. Now Heaven saw.”`, `Blood on the wall where they burned him. Let the sky read it.`, { affection: 2, awe: 2, corruption: 2 }],
          ["charm", `You look ridiculous holding it like Shen Yi.`, `You look ridiculous holding it like that. Very pure.`, `*She stares at her own hands, then bursts out laughing and flips the sword back into a proper grip.* “Fairy hands. Ugh.” *She sheathes it.* “Fine. No ceremony. I'll just kill anyone who tries. Simple.”`, `He laughed me out of the oath and into the truth. Typical.`, { affection: 3 }],
        ],
      ]
    ),
    talk(
      "duguxue_life09",
      "A Teacup, One Hand",
      { afterTalk: "duguxue_life08", restHours: 36, minChapter: 11 },
      "Dugu Xue lost to the Matriarch of the Crimson Eclipse and came home happier than she's ever been after a win. Her ribs will heal. She intends to lose again.",
      [
        [
          `*She comes back from the Crimson Eclipse bruised from scalp to heel and absolutely radiant.* “I challenged the Matriarch.” *She spits a little blood, happily, into the herb bed.* “She fought me with a teacup. One hand. Didn't spill a drop.”`,
          ["charm", `And you call that a loss?`, `You lost to a teacup, and you call that a loss?`, `*She laughs and then clutches her ribs.* “A thirty-thousand-year-old teacup! It's an honour!” *Wince.* “A painful honour. Carry me.”`, `He's laughing at me. He's going to carry me. Both good.`, { affection: 3 }],
          ["noble", `Sit down. Let me see the ribs.`, `Sit down before you fall down. Let me see the ribs.`, `*She sits, grumbling, and lets you pull her robe aside.* “Two cracked. One bent. She was very precise.” *Admiring:* “She said she could've done it with the saucer.”`, `He touches bruises like they're wounds that matter. They are, I suppose. Mine.`, { trust: 2, affection: 1 }],
          ["villain", `Next time she'll need two hands.`, `Next time, make her use both hands.`, `*Her eyes catch fire.* “Both hands.” *She tries to stand, fails, grins up at you from the ground.* “Give me a season. Then the saucer.”`, `He thinks I can make the oldest monster in the world put her tea down. So do I now.`, { awe: 2, corruption: 1 }],
        ],
        [
          `*She lets you wrap her ribs, wincing, grinning.* “She said I fight like a girl who's never been afraid to lose, because I've never had anything to lose.” *Her grin fades.* “She's wrong. I've got something now. It made me slower.”`,
          ["intimate", `Then I'll make you faster. Lose nothing.`, `Then I'll make you faster. You won't lose anything, Xue. Not me.`, `*She looks at you and doesn’t look away, the bandage half-tied.* “Promise that and I'll fight the sky one-handed.” *Softly:* “...Tie it tighter. I like it when you're careful.”`, `Something to lose. Him. The Tomb never warned me how heavy it would be. Or how good.`, { affection: 3, trust: 1 }],
          ["noble", `Slower is how people live long.`, `Slower is how people live long, Xue. That's not a flaw.`, `*She frowns at the idea.* “Long.” *She lets it sit.* “Old, you mean. Like I said at the stone.” *A grudging nod.* “Fine. Slower. Only at home.”`, `Old. With him. He keeps putting that word in my mouth. It tastes better each time.`, { trust: 3 }],
          ["villain", `Then fight like you'd lose me. Faster.`, `Then fight as if you'd lose me. Fear makes you faster, not slower.`, `*Her eyes go dark and bright at once.* “Fight scared.” *She flexes her sword hand.* “The Tomb way. The real one.” *She grins.* “Chi Yue's going to regret that teacup.”`, `Fear as a whetstone. He'd make a wonderful Tomb elder. I'll never tell him.`, { awe: 2, corruption: 2 }],
          ["villain", `The Dugu ended. You started. Fight like it.`, `The Dugu ended when you melted the seal. You're the first of something. Fight like it.`, `*She cracks her knuckles one by one.* “First.” *She looks at her hands, then at you.* “Not the last Dugu. The first... me.” *A laugh, low and fierce.* “The Matriarch's going to need both hands.”`, `I burned a clan and kept the sword. That's a beginning, not an end.`, { awe: 3, corruption: 2 }, { req: { flag: "duguxue_life_clan_ended" } }],
        ],
        [
          `*Bandaged and smug, she pulls you down onto the training mats by your sash.* “Ribs are bad. Everything else works.” *Her eyes gleam in the lamplight.* “Be careful with me, Sovereign. Just this once.” *A crooked grin.* “I'll pretend I hate it.”`,
          ["intimate", `Careful. Slow. Just this once.`, `Careful, then. Slow. Just this once.`, `*She does pretend to hate it, for nearly a minute.* *Then she stops pretending, and her bandaged hand finds yours, and holds on like she held on to your sleeve that first night.*`, `Slow. I never knew slow. He's teaching me. I'm a terrible student. Again.`, { affection: 4, trust: 1 }, { fade: true }],
          ["charm", `You'll lose this bout too.`, `Two losses in a day, Xue. You're on a streak.`, `*Her laugh turns into a wince and then into something else entirely.* “Losing.” *She tugs the sash free.* “I'm getting good at it. Watch.”`, `Losing to him is the only loss that feels like winning. Don't tell the Matriarch.`, { affection: 3, awe: 1 }, { fade: true }],
          ["noble", `Sleep. I'll hold you. Win tomorrow.`, `Sleep. I'll hold you, carefully. You can win tomorrow.`, `*She grumbles for a while about being treated like glass.* *Then she falls asleep mid-grumble, ribs bound, head on your arm, and doesn't reach for her sword once all night.*`, `He held me like I was precious. I was too tired to fight it. I didn't want to.`, { trust: 3, affection: 2 }],
        ],
      ]
    ),
    talk(
      "duguxue_life10",
      "The Back of the Stone",
      { afterTalk: "duguxue_life09", restHours: 48, minChapter: 13 },
      "The back of the hundredth stone has a line on it now. Dugu Xue says it's for later. She keeps visiting it anyway.",
      [
        [
          `*In the library beyond the sky Dugu Xue found her book. She read its last page and cut it out with her sword in front of the Scribe's shelves.* *Now, back at the Dugu graves, she lays the cut page on the hundredth stone and reads it aloud.* “'Died at the war-god's side, smiling.'” *She snorts.* “Smiling.”`,
          ["villain", `Burn it on the stone.`, `Burn it right there on the stone, Xue.`, `*She doesn't hesitate.* *The page catches, curls, and the ash blows over the ninety-nine names.* “There.” *She dusts her hands.* “Heaven can read the ash.”`, `One less page in the world. I'd burn the whole library with him.`, { awe: 2, affection: 1 }],
          ["noble", `Keep it. Proof you rewrote it.`, `Keep it. Proof that you rewrote it yourself.`, `*She folds it small and tucks it into her sword wrap.* “Proof.” *She pats the hilt.* “When I'm old and lying about how brave I was, I'll show them.”`, `Evidence. Yan Luo would approve. I'm keeping it next to my heart. Ugh.`, { trust: 2, affection: 1 }],
          ["charm", `You'd smile. Just not at his side.`, `You'd smile, Xue. You'd just never do it at his side.`, `*She actually smiles, crooked.* “No. At yours. Covered in someone else's blood.” *She shrugs.* “Heaven got the smile right. Wrong man.”`, `Heaven wrote one true word about me. Smiling. It just got the reason wrong.`, { affection: 3 }],
          ["noble", `The pen's broken. That page means nothing now.`, `The pen is broken, Xue. That page means nothing now. Nobody's does.`, `*She looks at the page as if it's a dead enemy.* “Nothing.” *She lets the wind take it.* “Good. Then everything after this, I wrote.”`, `No pen. No page. Just me and a sword and him. Finally.`, { trust: 3, righteous: 1 }, { req: { flag: "ending_pen_broken" } }],
          ["villain", `I ate that sentence. It's mine now.`, `I devoured the Script, Xue. That sentence is mine now, like everything else.`, `*Her grin is all teeth.* “Yours.” *She crumples the page and tosses it at your chest.* “Then rewrite it. ‘Lived. Smiling. Because her god said so.’”`, `He swallowed Heaven. I'm married to the sky now. Ha!`, { awe: 3, demon: 1 }, { req: { flag: "ending_script_devoured" } }],
          ["charm", `I have the pen. Want me to fix the ending?`, `I've got the pen in my sleeve, Xue. Want me to fix your ending?`, `*She snatches the page back.* “Don't you dare.” *Then, grudging:* “...Maybe add a bit where I beat the Matriarch. Just a small bit.”`, `He kept the pen. Of course he did. He's going to write me a win. I'm going to let him.`, { affection: 3 }, { req: { flag: "ending_pen_kept" } }],
        ],
        [
          `*She sits with her back against the hundredth stone, sword across her knees.* “Never thought past a fight. Now I've got a school, students who bow, a bed I sleep in.” *She frowns at the sky.* “What do I want, Sovereign? After Heaven. You tell me. I'll tell you if you're wrong.”`,
          ["noble", `Students who outlive you. A sword that outlives Heaven.`, `Students who outlive you, and a sword style that outlives Heaven.`, `*She thinks about it with real seriousness.* “A style.” *She draws a pattern in the dirt.* “The Dugu forms, without the Tomb in them.” *Nods.* “Right. You're right. Don't look smug.”`, `A legacy that doesn't kill children. I can build that. With him watching.`, { trust: 3 }],
          ["villain", `More enemies. Bigger ones.`, `More enemies, Xue. Bigger ones. I'll find them for you.`, `*Her laugh echoes off the stones.* “Bigger than Heaven?” *She grins.* “There's always something. Promise you'll find it.”`, `He'll never run out of wars for me. That's love, Tomb style.`, { awe: 3, corruption: 2 }],
          ["intimate", `Old. With me. Arguing about bouts.`, `To get old with me, arguing about who won more bouts.`, `*She closes her eyes, smiling.* “Old.” *She says it like a technique she's finally mastered.* “Eighty-three to seventy-one. My favour. I'm counting from now.”`, `Old. He said it again. I'm going to hold him to it until we're both dust.`, { affection: 4 }],
          ["noble", `The Edge, full. A hundred children, none dead.`, `The Edge full to the walls, and not one student ever buried.`, `*She doesn’t flinch. She doesn’t speak either.* “None.” *She looks at the ninety-nine names.* “That's the only score I care about now.” *Gruff:* “Help me keep it.”`, `Ninety-nine dead behind me. None ahead. That's what I want. He knew.`, { trust: 3, affection: 2 }, { req: { flag: "duguxue_life_school_open" } }],
          ["noble", `A Dugu clan that never builds another Tomb.`, `A Dugu clan, under you, that never builds another Tomb.`, `*She touches the stone.* “A clan that's just people with swords.” *She snorts.* “Boring. Safe. Mine.” *A pause.* “Yes.”`, `Head of a clan that won't eat its children. I'll guard that like a gate.`, { trust: 3 }, { req: { flag: "duguxue_life_clan_head" } }],
        ],
        [
          `*She takes Yan Ming's chisel from her pocket.* “The back of the stone. You said we'd fill it when we're old.” *She holds it out to you.* “I don't want to wait. One line. Now. For later.”`,
          ["intimate", `“She stood beside him. Not behind.”`, `Carve: “She stood beside him. Not behind.”`, `*She watches every stroke.* “Beside.” *She runs her thumb over it when you're done.* “That's the whole story. Everything else was just fights.”`, `My whole life on the back of a stone. Six words. He chose right.`, { affection: 4, trust: 2 }],
          ["villain", `“Heaven's enemy. And she won.”`, `Carve: “Heaven's enemy. And she won.”`, `*She whoops loud enough to scatter crows.* “And she won!” *She kisses the stone, then you, hard.* “Let Heaven read that every morning.”`, `Won. Carved in stone. The Tomb never got to say that about anyone.`, { awe: 3, affection: 2, corruption: 1 }],
          ["charm", `“Dugu Xue was right.”`, `Carve: “Dugu Xue was right.”`, `*She laughs until she has to lean on the stone.* “Over the gate and on my grave.” *She wipes her eyes.* “You never let a bet go. That's why I married you. Or whatever this is.”`, `He's going to make me laugh at my own funeral. Good. That's the plan.`, { affection: 3 }],
          ["villain", `“She never once let go of the sword.”`, `Carve: “She never once let go of the sword.”`, `*She nods, fierce and satisfied.* “Never.” *She pats the nameless blade in her lap, the one that still sleeps in your bed.* “True to the last stroke. Good.”`, `Sharp to the end. Next to him. That's all I ever wanted, and I didn't know it.`, { awe: 2, affection: 2 }, { req: { flag: "duguxue_life_sword_in_bed" } }],
          ["intimate", `“She let go of the sword, and held on.”`, `Carve: “She let go of the sword, and held on.”`, `*She goes very quiet while you carve it.* *When you're done she doesn't say anything at all. She just takes your hand, the way she took your sleeve that first night, and doesn't let go.*`, `He remembered the night I dropped it. Of course he did. That's the line. That's me.`, { affection: 4, trust: 2 }, { req: { flag: "duguxue_life_sword_racked" } }],
        ],
      ]
    ),
  ],
  // ===================================================================================
  // YAN MING · Imperial Concubine — the Mistress of the Inner Forge; warm, loud, forge metaphors for everything
  // New flags: yanming_life_anvil_inside / yanming_life_forge_apart (where she lives), yanming_life_truce_qingmo /
  // yanming_life_feud_qingmo (the ink-fingered ghost), yanming_life_guild (her forges across the provinces),
  // yanming_life_smiths_freed (the Citadel's chained smiths), yanming_life_signature_flaw (a flaw in every blade).
  // ===================================================================================
  yanming: [
    talk(
      "yanming_life01",
      "Washed, Apparently",
      { minMilestones: 5, restHours: 24 },
      "The Inner Pavilion has met its newest concubine, and it may never be the same. Where the anvil goes is settled.",
      [
        [
          `*Shrieks from the Inner Pavilion. Three maids flee past you with scrubbing brushes. Inside, Yan Ming sits in a lacquered bathing tub, arms folded on the rim, soot still streaked up to her elbows and a defiant grin on her face.* “They tried to wash me, Sovereign. All of me. With rose water.” *She flicks a petal at you.* “I fought back. The tub lost.”`,
          ["charm", `The tub never stood a chance.`, `The tub never stood a chance. Neither did the maids.`, `*Her big laugh rattles the screens.* “Not one!” *She leans her chin on her fist.* “Come here and admire my victory. Closer. You're allowed. I'm your concubine now, apparently.”`, `He's looking. Good. Let him look. I've got nothing to hide but the soot.`, { affection: 3 }],
          ["noble", `Nobody washes you who you don't want.`, `No one in this house washes you unless you ask them to. I'll tell them.`, `*Her grin softens at the edges.* “Unless I ask.” *She considers the rose petals.* “...I might ask you. Later. When I've decided I like you this week.”`, `He took my side against a bath. That's the sweetest thing anyone's done in a month.`, { trust: 2, affection: 1 }],
          ["villain", `I told them to. I wanted to see you fight.`, `I sent them. I wanted to see what happened when someone tried.`, `*She stares, then throws a sponge at your head.* “Villain!” *She's laughing too hard to aim.* “Next time send Tie Shan. He'd at least bring stew.”`, `He set a trap for me with bathwater. I walked straight into it. Again.`, { awe: 2, affection: 1 }],
        ],
        [
          `*She hauls herself out, wraps a robe on backwards and drips across the Pavilion's polished floor to the window. Below, the Inner Pavilion's courtyard is all raked gravel and a single sad pine.* “Look at that. Gravel.” *She says it like an insult.* “Where's the anvil going to go?”`,
          ["noble", `Wherever you want it.`, `Wherever you want it to go. It's your home now.`, `*She turns, startled.* “My home.” *She tests the word like a new alloy.* “...Then it goes where the pine is. Sorry, pine.”`, `Home. With an anvil. I hadn't let myself want that.`, { trust: 2, affection: 2 }],
          ["charm", `Next to the bed. For emergencies.`, `Next to the bed. For midnight emergencies.`, `*She roars.* “What emergency needs an anvil at midnight?” *She thinks about it.* “...Don't answer that. Yes. Fine. Small one.”`, `He'd sleep next to my anvil. He'd sleep next to me. Same thing, really.`, { affection: 3 }],
          ["intimate", `Keep the forge. Let me come to you.`, `Keep your forge in the Wastes wing. I'll come to you there.`, `*She leans on the window frame.* “Come to me.” *A slow, warm smile.* “The consort who visits the smith. That's a better story than the smith who moves into the Pavilion.”`, `He'd walk down the hill to me. Every night? I'll hold him to it.`, { affection: 3 }],
        ],
        [
          `*Evening. The maids have regrouped and are hovering at the door with silk slippers. Yan Ming sits on the edge of the bed with her hammer across her knees, the consort's phoenix ribbon still tied around its haft.* “Decide for me, Sovereign. Do I live up here, or do I keep my forge and come up the hill when I feel like it?”`,
          ["noble", `Bring the anvil up. The Pavilion needs noise.`, `Bring the anvil up. This Pavilion has been far too quiet.`, `*She whoops.* *By midnight there's an anvil where the pine was and a fire in the courtyard brazier, and the whole Inner Pavilion smells of hot iron.* “There. Now it's a house.”`, `My anvil under his windows. Every morning he'll hear me. Good.`, { trust: 2, affection: 3 }, { setFlag: "yanming_life_anvil_inside" }],
          ["intimate", `Keep the forge apart. Make me walk to you.`, `Keep your forge apart, and make me walk down to you.`, `*She grins, slow and pleased.* “Make you walk.” *She stands and kisses you, hard and warm.* “The apprentices will learn to leave when you knock. Or they'll learn things.”`, `He'll come down the hill in the dark. To me. To the soot. I'll keep the coals banked.`, { affection: 4 }, { setFlag: "yanming_life_forge_apart" }],
          ["villain", `Both. The Pavilion is yours, and the forge.`, `Both. Claim the Pavilion and keep the forge. Let them adjust.`, `*Her eyebrows go up.* “Both. Greedy.” *She swings the hammer onto her shoulder.* “I'll take the anvil up and leave the big furnace down there. Let everyone run between.”`, `Two homes, both mine. He doesn't make me choose. He makes everyone else run.`, { awe: 2, affection: 2 }, { setFlag: "yanming_life_anvil_inside" }],
        ],
      ]
    ),
    talk(
      "yanming_life02",
      "Tempering",
      { afterTalk: "yanming_life01", restHours: 24 },
      "The coals were banked by dawn. The apprentices have stopped asking why the Sovereign's sleeves are always singed.",
      [
        [
          `*Late. The forge glows low and orange. Yan Ming catches your hand as you pass, turns it palm up and thumbs every callus, humming like she's grading steel.* “Hm. Sword calluses. Brush calluses. A new one, here.” *She presses it.* “That's from my hammer. You've been swinging it when I'm not looking.”`,
          ["charm", `I wanted to know what you feel.`, `I wanted to know what you feel all day.`, `*Her eyes go warm.* “What I feel.” *She puts your hand flat against her own palm, callus to callus.* “That. All day. And you, now, at night.”`, `He picked up my hammer to understand me. Who does that? Mine, that's who.`, { affection: 3 }],
          ["noble", `Your hammer's better balanced than mine.`, `Your hammer is better balanced than any sword I own.`, `*She preens shamelessly.* “Of course it is. I made it.” *She doesn't let go of your hand.* “I could make you one. If you're good.”`, `He praises my work before he praises me. He knows which one I'll believe.`, { trust: 2, affection: 1 }],
          ["villain", `Grade me, then. Out loud.`, `Go on. Grade me, Mistress. Out loud.`, `*A wicked grin.* “Out loud?” *She circles you slowly, thumbs your jaw, your collarbone.* “Good stock. Bad temper. Needs more heat.”`, `He wants me to say it. Fine. I've never been quiet about good steel.`, { affection: 2, awe: 1 }],
        ],
        [
          `*She leans her bare, sweat-sheened forearms on your chest, the forge-light gilding the soot on her skin.* “So, Sovereign.” *All innocence, which is a lie.* “Does your blade need tempering tonight?”`,
          ["intimate", `It's been in the fire all day. Thinking of you.`, `It's been in the fire all day, thinking of you.`, `*She bursts out laughing against your chest.* “Terrible. That was terrible.” *She doesn't move away. She moves closer.* “Say another one. I like them terrible.”`, `He's worse at this than me. That's why it works.`, { affection: 3 }],
          ["charm", `You tell me. You're the expert.`, `You tell me, Mistress. You're the expert.`, `*She hums, thoughtful, and runs one sooty thumb down the front of your robe.* “Expert says: very hot. Quench needed. Urgently.”`, `He hands me the hammer every time. Every time.`, { affection: 3 }],
          ["noble", `Only if you let me temper you back.`, `Only if you let me return the favour, afterwards.`, `*Her brows rise.* “Afterwards.” *A slow, delighted grin.* “Listen to him. Planning the whole forging. Fine. You first.”`, `He thinks about my pleasure before his own. That's rare steel.`, { affection: 2, trust: 2 }],
        ],
        [
          `*She walks you backwards until your shoulders meet the cool stone beside the quench barrel, her laugh low and warm, soot on both of you now.* “Last chance to run, Sovereign. Once I start a temper I don't stop halfway.”`,
          ["intimate", `Then don't stop.`, `Then don't stop. Not halfway, not at all.`, `*She doesn't.* *She pulls your robe open with the same sure hands that fold steel, and the forge-light roars a little higher as if someone worked the bellows.*`, `Hot iron, held right. That's all love is. I always knew.`, { affection: 4, trust: 1 }, { fade: true }],
          ["villain", `Bar the door. The apprentices know the knock.`, `Bar the forge door. The apprentices know my knock by now.`, `*She cackles and kicks the bar down into its brackets without looking.* “They know your knock and they know to run.” *Her hands are already busy with your sash.* “Good apprentices. I'll raise their pay.”`, `My forge. My Sovereign. My rules.`, { affection: 3, awe: 1 }, { fade: true, req: { flag: "yanming_life_forge_apart" } }],
          ["charm", `The Pavilion maids are going to faint.`, `Right here under the Pavilion windows? The maids are going to faint.`, `*She looks up at the dark windows, then back at you, utterly unrepentant.* “Let them. They wanted to wash me.” *She drags you down beside the anvil.* “Now they can hear what they missed.”`, `The whole Inner Pavilion will know who the Sovereign's smith is. Good.`, { affection: 3, awe: 1 }, { fade: true, req: { flag: "yanming_life_anvil_inside" } }],
          ["noble", `Slowly, then. A long fold.`, `Slowly, then. A long fold, the way you like it.`, `*Her eyes soften.* “A long fold.” *She takes your face in both soot-dark hands.* “You remembered how I like the good blades made.” *She kisses you, slowly, all the way through.*`, `Slow and careful, like a sword you mean to keep. He means to keep me.`, { affection: 3, trust: 2 }, { fade: true }],
        ],
      ]
    ),
    talk(
      "yanming_life03",
      "Soot on the Annals",
      { afterTalk: "yanming_life02", restHours: 36, minChapter: 9 },
      "The war between the forge and the Scripture Tower has a new front. Whether it ends in a truce or escalates is now on record.",
      [
        [
          `*Yan Ming storms into your study and slaps a page of the Annals on your desk.* “Read it. Third line.” *You read: ‘In this season the smith Yan Ming entered the inner court, hereafter the Concubine of Soot.’* *She's purple.* “Concubine of SOOT. In the permanent record. In ink that doesn't fade!”`,
          ["charm", `It's affectionate. In her way.`, `It's affectionate, Ming. In her terrible, footnoted way.`, `*She stares at you.* “Affectionate?” *She rereads it.* “...She did use the good ink.” *Grudging.* “That's still a declaration of war.”`, `Affectionate. The ghost. I'll be affectionate back. With a bucket.`, { affection: 2 }],
          ["noble", `I'll ask her to correct it.`, `I'll ask Qing Mo to correct the entry.`, `*She deflates a little.* “You'd do that?” *Then she puffs back up.* “No. If you correct it she wins. She'll write that you corrected it. With a footnote.”`, `He'd stand up for me against the Annals. That's worth more than the line.`, { trust: 2 }],
          ["villain", `Then write her one back. In iron.`, `Then answer in kind. Cast her a title of your own, in iron.`, `*Her eyes light up.* “In iron.” *She's already sketching.* “A plaque. On the Scripture Tower door. ‘The Ink-Fingered Ghost.’ Cast deep. Lasts longer than paper.”`, `Iron beats ink. He knows it. He's on my side. Probably.`, { affection: 2, awe: 1 }],
        ],
        [
          `*She drops into the chair across from you and props her boots on your desk.* “That's not the real problem.” *She picks at a callus.* “She's in here every evening. Arguing with you about footnotes. You laugh at her jokes. I've heard you through the wall.” *She doesn't look up.* “I don't make footnote jokes.”`,
          ["intimate", `You make me laugh harder. Louder too.`, `You make me laugh harder, Ming. And louder. The whole hill hears it.`, `*She tries to scowl and fails.* “Louder.” *She pushes her boots against your arm.* “That's true. She makes you chuckle. I make you choke on your tea.”`, `He laughs at me with his whole chest. She only gets his sleeve. Ha.`, { affection: 3, jealousy: -2 }],
          ["noble", `She argues with me. You build with me.`, `She argues with me about the past. You build the future with me.`, `*She goes quiet, surprised.* “Build.” *She takes her boots off the desk.* “...That's a good line. Don't let her steal it for the Annals.”`, `He sees the difference. I was afraid he didn't.`, { trust: 3 }],
          ["villain", `Jealous, Mistress? It suits you.`, `Jealous, Mistress? It suits you. Red to the ears.`, `*She throws a brush at you.* “Not jealous! Competitive!” *She is very red.* “It's different. Competitive means I win.”`, `He likes me jealous. Of course he does. Villain.`, { affection: 2, jealousy: 1 }],
          ["charm", `She's mine too. You'll have to share the study.`, `She's in my court too, Ming. You'll both have to share the study.`, `*She groans at the ceiling.* “Share.” *She considers the room.* “Fine. She gets the desk. I get the hearth. And your lap's neutral ground.”`, `Two of us in his court. One with ink, one with soot. He'll be filthy forever.`, { affection: 2, trust: 1 }, { req: { flag: "bond_qingmo_complete" } }],
        ],
        [
          `*She picks up the Annals page again, considering it.* “Right. I need an answer to this. A permanent one.” *She looks at you.* “Help me decide, Sovereign. Peace or war?”`,
          ["noble", `Forge her a brush. Steel nib. Make peace.`, `Forge her a brush with a steel nib, and make peace.`, `*She chews her lip.* “A steel nib. She'd never wear it down.” *A slow grin.* “She'd hate how much she loves it.” *Two days later a perfect brush appears on Qing Mo's desk. The next Annals entry reads ‘Yan Ming, the Smith of the Inner Court.’ With a footnote: ‘Also of soot.’*`, `A truce, in steel. She took it. She kept the footnote. Fair.`, { trust: 3, affection: 2 }, { setFlag: "yanming_life_truce_qingmo" }],
          ["villain", `War. Soot on every scroll, forever.`, `War, Ming. Soot on every scroll, forever.`, `*She cracks her knuckles happily.* “Forever.” *Within a week the Scripture Tower's east wing has a fine black film on every surface and Qing Mo has footnoted her nine more times.* *Both of them look happier than they have all year.*`, `A good feud keeps the fire hot. He knows. He's fanning it.`, { affection: 2, awe: 1 }, { setFlag: "yanming_life_feud_qingmo" }],
          ["charm", `Both. A brush with soot in the ink chamber.`, `Both. Forge her the brush, and fill its reservoir with soot.`, `*She howls.* “Every character she writes, grey!” *She's still laughing when she runs to the forge.* “She'll curse me in perfect calligraphy. Grey calligraphy.”`, `Peace with a joke in it. The only peace I've ever liked.`, { affection: 3 }, { setFlag: "yanming_life_truce_qingmo" }],
        ],
      ]
    ),
    talk(
      "yanming_life04",
      "Abyss Obsidian",
      { afterTalk: "yanming_life03", restHours: 48, minChapter: 8 },
      "Yan Ming has seen the Velvet Abyss's black glass and decided the Nine Provinces need more of her forges. Whether they get them is on record.",
      [
        [
          `*She comes back from the Velvet Abyss with a cart of black glass and the eyes of a woman who's seen a new god.* “Abyss obsidian, Sovereign. It holds an edge like a grudge.” *She lifts a shard to the light; it drinks it.* “Their smiths don't know what they have. They make doorknobs. DOORKNOBS.”`,
          ["charm", `You look like you're in love.`, `You look like a woman in love, Ming.`, `*She hugs the cart.* “I am! With rocks!” *She looks at you.* “Don't worry. You're still my favourite rock.”`, `He's teasing me about a cart of stone. He's not wrong.`, { affection: 3 }],
          ["noble", `Show me what it can do.`, `Show me what it can do. I want to understand it.`, `*She's already at the anvil.* “Watch.” *Three strikes, and the shard folds like no glass should.* “It remembers heat. Like a person who's been burned once and learned.”`, `He wants to learn my craft, not just use it. That's rarer than obsidian.`, { trust: 2, affection: 1 }],
          ["villain", `Then we'll take the Abyss's mines.`, `Then the Abyss's mines should belong to Cloudpeak.`, `*She whistles.* “Take them.” *She considers it, professionally.* “The Empress would charge us our teeth. Or you'd charm her out of them.” *A grin.* “Either way, I get the rocks.”`, `He'd steal a mountain for my forge. I shouldn't find that romantic.`, { awe: 2, demon: 1 }],
        ],
        [
          `*By the forge fire she spreads a map of the Nine Provinces on the anvil, weighted with hammers, and starts stabbing it with a charcoal stick.* “Ashen Wastes. Velvet Abyss. Jade Metropolis has good tin. Frostveil has star-iron nobody can work.” *Stab.* “Forges, Sovereign. Yan forges. Everywhere.”`,
          ["noble", `A guild. Your rules, every smith fairly paid.`, `A guild, then. Your rules, every smith fairly paid.`, `*She looks at you, then at the map.* “A guild.” *Her charcoal hovers.* “My master would have laughed himself sick. A Furnace Town girl with a guild.” *She draws a circle around Cloudpeak.* “Here first.”`, `My name on forges across the provinces. Fairly paid. He'd let me build that.`, { trust: 3 }],
          ["villain", `Forges that arm only my allies.`, `Forges that sell only to my allies. Nobody else gets Yan steel.`, `*She considers the map coldly.* “Embargo.” *She draws a line through the Righteous Alliance's lands.* “Let them fight with doorknobs.”`, `A weapon that's a forge. He thinks bigger than any warlord I've met.`, { awe: 2, corruption: 1 }],
          ["intimate", `Only if you come home between them.`, `Build them all. Just come home to me between them.`, `*Her charcoal stops.* “Home.” *She sets it down.* “...You'd let me go that far?” *She laughs, wet.* “Then I'll always come back. The best anvil's here.”`, `He'd let me leave. That's why I never will, not for long.`, { affection: 3, trust: 1 }],
        ],
        [
          `*She stares at the charcoaled map for the time a bell takes to stop humming.* “It's big. It's years.” *She looks at you, suddenly uncertain, which she almost never is.* “Is it too big, Sovereign? Tell me straight. I'll hit you either way, but tell me straight.”`,
          ["noble", `It's exactly your size. Start the guild.`, `It's exactly your size. Start the guild, Ming.`, `*She grins, slow and blinding.* “My size.” *She rolls up the map and tucks it under her arm like a banner.* “Yan Guild. Cloudpeak first, then the Wastes. I'll write to every smith I ever drank under the table.”`, `He said it's my size. He's never once lied to me about steel.`, { trust: 3, affection: 2 }, { setFlag: "yanming_life_guild" }],
          ["villain", `Too big for anyone but us. Do it.`, `Too big for anyone else. Not for us. Do it.`, `*She laughs.* “Us.” *She slaps the map.* “Then the Yan Guild arms the Sovereign's war, and nobody else's.” *A wink.* “I'll still charge you.”`, `Our guild. Our war. I'll forge the whole sky's worth of blades.`, { awe: 2, affection: 2 }, { setFlag: "yanming_life_guild" }],
          ["charm", `Start with one forge. In the Pavilion.`, `Start with one. The anvil under my window counts.`, `*She snorts.* “One.” *But she pins the map to the forge wall where she'll see it every morning.* “One at a time. Like folds. Fine.”`, `He talked me down without saying no. Sneaky. The map stays up.`, { affection: 2 }],
        ],
      ]
    ),
    talk(
      "yanming_life05",
      "A Caravan Smith Named Bai Tie",
      { afterTalk: "yanming_life04", restHours: 48 },
      "Yan Ming's old flame came up the mountain with a commission and a question. She answered both, and you were there for it.",
      [
        [
          `*A caravan at the gate: a broad, sunburned man with a smith's arms and a cart of Furnace Town iron. He sees Yan Ming in the courtyard and goes red to the ears.* “Ming.” *She goes even redder.* “Bai Tie.” *She turns to you, very fast.* “Old friend. Very old. Ancient. Stop smiling.”`,
          ["charm", `Like what? I'm smiling.`, `Like what, Ming? I'm only smiling.`, `*She jabs you in the ribs.* “That's the smile you use on Sons of Destiny before you ruin them.” *She hisses:* “He's harmless. He's a sweetheart. Be nice.”`, `He's smiling at Bai Tie like a fox at a henhouse. I should not find that hot.`, { affection: 2 }],
          ["noble", `Welcome him. Old friends eat first here.`, `Welcome him, then. In this sect old friends eat first.`, `*She looks relieved and suspicious at once.* “Eat first.” *She waves Bai Tie in.* “Tie Shan's cooking. Don't argue with Tie Shan.”`, `He's being gracious. That's worse than jealous. I can't fight gracious.`, { trust: 2 }],
          ["villain", `Old friend, or old flame?`, `Old friend, Ming, or old flame?`, `*She closes her eyes.* “Flame.” *She opens them.* “Twenty years ago. I nearly married him. Then I picked a forge instead. Happy?”`, `He always finds the crack. Every blade, every story.`, { awe: 1, affection: 1, jealousy: 1 }],
        ],
        [
          `*Over dinner Bai Tie is shy and kind and plainly still in love with her. Afterward he asks to speak with her alone, and she drags you along anyway.* *He clears his throat.* “Furnace Town's rebuilding. I've a forge with two hearths. One's empty.” *To Yan Ming:* “It's always been empty, Ming.”`,
          ["noble", `It's her choice. I'll respect it.`, `It's her choice, and I'll respect whatever she says.`, `*Yan Ming stares at you, then at Bai Tie.* “My choice.” *She listens to the forge.* “You'd let me go back to the Wastes. Just like that.”`, `He'd let me go. Gods. He'd actually let me go. That's why I can't.`, { trust: 3 }],
          ["villain", `She has a forge. Under my windows.`, `She has a forge, Master Bai. Under my windows.`, `*Bai Tie flinches. Yan Ming kicks you under the table, hard, and is grinning about it.* “He means: no thank you.” *Softer, to Bai Tie:* “He means it very possessively.”`, `He said it like a man claiming a mountain. I'm the mountain. I'm melting.`, { affection: 2, awe: 2, jealousy: 1 }],
          ["intimate", `Ming. Look at me, not him, and answer.`, `Ming. Look at me, not at him, and answer him.`, `*She does, and her eyes are bright.* *She turns to Bai Tie without looking away from you.* “My hearth's full, Tie. It's been full a while.”`, `He asked me to look at him. I did. It was easy.`, { affection: 4 }],
        ],
        [
          `*Bai Tie leaves at dawn with a good meal in him and a commission for his forge, his shoulders a little lighter. Yan Ming watches the caravan go from the wall.* “He waited twenty years for an answer I gave in one breath.” *She rubs her face.* “Was that cruel, Sovereign? Tell me straight.”`,
          ["noble", `Kind. You stopped him waiting.`, `It was kind. You stopped him waiting. That's a gift.`, `*She nods slowly.* “Stopped the waiting.” *She thinks of Shu Yao, maybe, or of eleven bells.* “Yes. Waiting's the worst temper there is.”`, `He knows about waiting. Everyone in this sect does.`, { trust: 3, affection: 1 }],
          ["charm", `Cruel to me. I had to watch him blush.`, `Cruel to me. I had to watch a grown man blush for an hour.`, `*Her laugh comes back, full-chested.* “You were jealous!” *She pokes you.* “The Sovereign of Cloudpeak, jealous of a tinker. I'm telling Dugu.”`, `He was jealous. He pretended not to be. I'll be smug for a month.`, { affection: 3 }],
          ["villain", `Commission him. Your guild needs his hearth.`, `Then hire him. Your guild needs a second hearth in Furnace Town.`, `*She turns, startled, and then laughs.* “Make him a guild master.” *She shakes her head.* “That's cold, Sovereign. Kind and cold. He'll love it.” *She's already writing.*`, `Turn the old flame into a guild forge. He wastes nothing. Not even my exes.`, { awe: 2, trust: 1 }, { req: { flag: "yanming_life_guild" } }],
        ],
      ]
    ),
    talk(
      "yanming_life06",
      "The Chained Forges",
      { afterTalk: "yanming_life05", restHours: 36, minChapter: 9 },
      "Yan Ming saw what the Upper Tribunal did to its smiths. What happens to the chained forges of the Citadel was decided by a very angry woman with a hammer.",
      [
        [
          `*In the Upper Citadel, beneath the white towers, you find her in a forge-hall where a hundred smiths work in thin silver chains, each linked to an anvil.* *Yan Ming stands in the doorway, hammer in hand, absolutely silent. You've never seen her silent.* “Chained,” she says at last. “To the anvils. Their whole lives.”`,
          ["noble", `Then we unchain them. Today.`, `Then we unchain them, Ming. Today.`, `*She turns, and her eyes are wet and furious.* “Today.” *She walks to the nearest smith and sets her hammer on his chain.* “Hold still, brother.”`, `He didn't hesitate. Not for one breath. That's my Sovereign.`, { trust: 3, righteous: 2 }],
          ["villain", `The Tribunal's work. Break it, and the Tribunal.`, `This is the Tribunal's work. Break it, and break the Tribunal with it.`, `*Her grip tightens on the hammer.* “Both.” *She looks up at the white towers as if she could reach them.* “I'd like to forge a few chains of my own. For the right necks.”`, `He's angry too. Quietly. That's the scariest kind.`, { awe: 2, corruption: 1 }],
          ["intimate", `Ming. Breathe. Then swing.`, `Ming. Breathe first. Then swing.`, `*She breathes, because you asked.* *Then she swings, and the first chain parts with a sound like a bell.*`, `He steadied me. Then he let me hit things. Perfect.`, { affection: 3 }],
        ],
        [
          `*Chain after chain. The freed smiths stand rubbing their ankles, too stunned to speak. An old woman with burn-scarred hands catches Yan Ming's sleeve.* “Where do we go, mistress? We've never been anywhere but here.”`,
          ["noble", `Cloudpeak, if they want. Paid, free.`, `Cloudpeak, if they want it. Paid wages, free to leave.`, `*Yan Ming squeezes the old woman's hands.* “Paid. Free. You can walk out any morning and nobody'll chain you.” *She laughs, wet.* “You won't want to. The food's too good.”`, `A forge with a hundred free hands. That's the first real gift I've ever given anyone.`, { trust: 3, righteous: 2 }],
          ["villain", `Wherever they like. But they forge for us.`, `Wherever they like, as long as they forge for Cloudpeak first.`, `*Yan Ming hesitates, then nods.* “First. Not only.” *She looks at you.* “They'll say yes. You know they'll say yes. Freedom and an employer.” *A wry smile.* “You're always a merchant at the end.”`, `Free, and ours. He makes chains out of gratitude. Softer ones.`, { awe: 2 }],
          ["noble", `Into the Yan Guild. Every one a master.`, `Into the Yan Guild, every one of them a master smith.`, `*She whoops so loud the white towers echo.* “Masters!” *She lifts the old woman's scarred hand like a champion's.* “Guild masters, every one. First guild seal goes to you, grandmother.”`, `My guild. Built from Heaven's slaves. Let Heaven choke on that.`, { trust: 3, affection: 2 }, { req: { flag: "yanming_life_guild" } }],
        ],
        [
          `*That night, in the guest wing of the Citadel, she sits with her hammer across her knees and stares at the silver chains piled in the corner like dead snakes.* “What do I do with them? A hundred chains. Good silver.” *Her voice is tight.* “I don't want them anywhere near my forge.”`,
          ["noble", `Melt them into a bell for the freed smiths.`, `Melt them into a bell. Let the freed smiths ring it.`, `*Her face crumples and smooths.* “A bell.” *She touches the chains.* “Twelve tries for the last one. This one I'll get on the first.” *She does, a week later. It rings like laughter.*`, `Chains into a bell. He knew. He always knows what I need to hammer.`, { trust: 3, affection: 2, righteous: 1 }, { setFlag: "yanming_life_smiths_freed" }],
          ["villain", `Send them to the Patriarch. Fitted.`, `Have them refitted and sent to the Patriarch's council. Their size.`, `*Her laugh is low and not entirely kind.* “Fitted.” *She's already measuring with her eyes.* “I remember every one of their faces. I'll make them comfortable. For a while.”`, `I never thought I'd make chains. For them, I'd make them beautiful.`, { awe: 2, corruption: 2, demon: 1 }, { setFlag: "yanming_life_smiths_freed" }],
          ["intimate", `Leave them. Come here. You've done enough.`, `Leave them for tonight. Come here. You've done enough today.`, `*She looks at the chains, then at you.* *She sets the hammer down and crawls into your arms, soot and silver dust and all.* “A hundred,” she mumbles into your chest. “A hundred people. Hold on. Tightly.”`, `He held me while my hands shook. A hundred. I did that. We did that.`, { affection: 4 }, { setFlag: "yanming_life_smiths_freed" }],
        ],
      ]
    ),
    talk(
      "yanming_life07",
      "You Didn't Ask Me",
      { afterTalk: "yanming_life06", restHours: 48 },
      "You wore another smith's blade. Yan Ming made sure you'll never forget whose hands you trust, and then she made up for it at length.",
      [
        [
          `*You come back from a court audience wearing a gifted sword from the Upper Citadel's treasury, celestial steel, a little showy. Yan Ming sees it on your hip from across the courtyard and stops mid-swing.* *She doesn't say a word. She just goes back to hammering, very loudly, and doesn't look at you again all afternoon.*`,
          ["noble", `It was a diplomatic gift. I had to wear it.`, `It was a diplomatic gift, Ming. Protocol. I had to wear it once.`, `*Clang.* “Protocol.” *Clang.* “You know what's wrong with it? The balance is a hand too far forward. It'll tire your wrist by the hundredth cut.” *Clang.* “But it's PROTOCOL.”`, `He wore it once. For politics. My head knows that. My hands don't.`, { trust: 2, affection: -1 }],
          ["charm", `It's hideous. I wore it to make you laugh.`, `It's hideous, isn't it? I wore it to make you laugh.`, `*Clang.* “I'm not laughing.” *Her mouth twitches.* “...The tassel is a crime.” *Clang.* “Still not laughing.”`, `He's trying. I'm not ready to let him. Five more swings.`, { affection: 1 }],
          ["villain", `It's a fine blade. Better than you'd think.`, `It's a fine blade, actually. Better than you'd think.`, `*The hammer stops.* *She turns, and her face is completely calm, which is so much worse than shouting.* “Better than I'd think.” *She sets the hammer down.* “Go and sleep with it, then.”`, `Better. He said better. I could melt the whole Citadel.`, { awe: 1, affection: -2 }],
        ],
        [
          `*That night the forge door is barred. Through it you hear her working, furious and fast, the same fold over and over.* *Dugu Xue, passing, stops beside you.* “She's making you a sword.” *A grin.* “To stab you with or to give you. Coin toss. My money's on both.”`,
          ["noble", `Knock. Tell her the truth: I missed her steel.`, `Knock, and tell her the truth: I missed the weight of her steel.`, `*The hammering stops.* *The quench tank hisses once.* *The bar lifts.*`, `He missed my steel. The idiot could've said that first.`, { trust: 3 }],
          ["charm", `Slide the celestial blade under the door. Blade first.`, `Slide the celestial sword under the door, blade first, as a surrender.`, `*A pause. Then a snort of laughter from inside.* “Blade first. Idiot.” *A clang as the gift sword hits the scrap pile.* *The bar lifts.*`, `He surrendered with somebody else's sword. I'll melt it into nails.`, { affection: 3 }],
          ["intimate", `Sit by the door until she opens it.`, `Sit down against the door and wait until she opens it.`, `*You wait. The hammering goes on for an hour, two. Then, quietly, it stops.* *The door opens and she nearly trips over you.* “You stayed.” *Her voice cracks.* “On the cold stone. Idiot.”`, `He sat in the cold for me like a dog at a forge door. I'm keeping him.`, { affection: 3, trust: 1 }],
          ["noble", `The Chronicler's sent her a note. On your side.`, `Hand her the note Qing Mo left at your desk. It's on her side.`, `*She snatches it through the gap and reads it aloud, astonished.* “'Strictly speaking, the Sovereign's taste in swords was always appalling before you. Annals entry pending.'” *The bar lifts.* “The ghost took my side.” *She looks shaken.* “Our truce works.”`, `The ink-fingered ghost wrote me a note. In my favour. The world's ending.`, { trust: 2, affection: 2 }, { req: { flag: "yanming_life_truce_qingmo" } }],
          ["charm", `Tell her Qing Mo's already footnoted the fight.`, `Tell her through the door that Qing Mo has already footnoted this quarrel.`, `*The bar flies up so fast it bounces.* “She WHAT?” *Yan Ming storms out, hammer in hand, then sees your face and stops.* “...You lied.” *She glares.* “Fine. It worked. Get in here before she actually does it.”`, `He used the feud to open my door. Low. Brilliant. Low.`, { affection: 2, awe: 1 }, { req: { flag: "yanming_life_feud_qingmo" } }],
        ],
        [
          `*On the anvil lies a new sword, still warm: plain, perfectly balanced, your grip worn into the hilt as if you'd carried it for years.* *She wipes her hands, not looking at you.* “I measured your hand while you slept. Months ago. I was saving it.” *Her voice wobbles.* “Then you went and wore THAT.”`,
          ["intimate", `Then it's the only blade I'll wear. Forever.`, `Then this is the only blade I'll wear, Ming. Forever.`, `*She turns, and her face is wet and furious and glowing.* “Forever.” *She grabs your collar.* “I'll hold you to that, Sovereign.” *She pulls you down against the warm anvil.* “Starting now.”`, `Forever. He said forever about my steel. I'll make him a hundred.`, { affection: 4, trust: 2 }, { fade: true }],
          ["villain", `Make it up to me, then. You barred the door.`, `You barred me out, Ming. Make it up to me.`, `*Her laugh is half sob.* “Make it up to YOU?” *She hauls you in by the belt.* “Villain. Shameless.” *She kicks the door shut.* “Fine. I'll make it up to you. Properly. You won't walk straight.”`, `He turned my apology into his. Of course he did. I'll take the long way round.`, { affection: 3, awe: 1 }, { fade: true }],
          ["noble", `I'm sorry. Teach me its name.`, `I'm sorry, Ming. Teach me what its name is.`, `*She blinks hard.* “Name.” *She touches the blade.* “Didn't give it one.” *She looks at you.* “You name it. Then it's ours.” *You do. She cries a little, and then laughs, and then doesn't let go of you until dawn.*`, `He asked its name. Nobody asks a sword's name but smiths and lovers.`, { trust: 3, affection: 2 }],
        ],
      ]
    ),
    talk(
      "yanming_life08",
      "The Halberd Without a Flaw",
      { afterTalk: "yanming_life07", restHours: 48, minChapter: 11 },
      "Heaven sent the war-god back with a flawless halberd. Yan Ming has decided that Heaven doesn't get to edit her work.",
      [
        [
          `*After the Echo tide breaks on the gate, Yan Ming walks the field with a lantern until she finds what she's looking for: the Ember Halberd the war-god's Echo carried, lying in the ash.* *She turns it over in her hands, again and again.* “No flaw.” *Her voice is hollow.* “Heaven forged it back without my flaw. It edited me out.”`,
          ["noble", `It's a copy. The real one has your fold.`, `It's a copy, Ming. The real one, the one you made, has your fold.`, `*She grips the shaft.* “A copy.” *She runs her thumb down it.* “Perfect. Dead. No hand in it.” *She drops it like something rotten.* “Heaven can't forge. It can only copy.”`, `He's right. It's a corpse of a halberd. Mine was alive.`, { trust: 3 }],
          ["villain", `Then give it a flaw. Now. Here.`, `Then give it a flaw, Ming. Right now. Here.`, `*Her eyes go hot.* “Here.” *She sets the halberd on a broken shield, pulls her hammer from her belt and strikes once, exactly where the fold should be.* *The perfect steel cracks along a line only she can see.* “There. Heaven, read that.”`, `One blow. He gave me the nerve and I gave Heaven the bill.`, { awe: 3, corruption: 1 }],
          ["intimate", `Your flaw was the best part of it.`, `Your flaw was the best part of that halberd. Heaven didn't understand it.`, `*She laughs, raw.* “Best part.” *She holds the lantern closer.* “...Yes. It was. It was mine.” *She leans her forehead against your shoulder.* “Say it again. I need it to be true.”`, `My flaw was the best part. He'd say it about me too. He has.`, { affection: 3 }],
        ],
        [
          `*She sits on the gate steps with the copied halberd across her knees.* “Bend or bite. I chose, back then, what my flaw would do on his worst day.” *She looks at you.* “And Heaven just... deleted it. Like my choice didn't count.”`,
          ["noble", `It counted. He bent. He lived.`, `It counted. He bent in front of everyone, and he lived. The Echo is what Heaven made of him after.`, `*She lets out a breath.* “He bent. He lived.” *She nods slowly.* “The real one did. Heaven's copy never got the chance to learn.” *A crooked smile.* “Poor thing.”`, `Mercy in the metal. It worked. Heaven couldn't copy that because it never had it.`, { trust: 3, righteous: 1 }, { req: { flag: "yanming_flaw_humbles" } }],
          ["villain", `It counted. It bit him. Heaven was afraid.`, `It counted. It bit him, and Heaven was afraid enough to cut it out.`, `*Her eyes gleam.* “Afraid.” *She weighs the halberd.* “Heaven was afraid of a flaw I hammered in at midnight.” *She grins, savage and proud.* “Good.”`, `I scared the sky with a fold. He made me brave enough to make it.`, { awe: 3, corruption: 1 }, { req: { flag: "yanming_flaw_bites" } }],
          ["noble", `Your choice counted. Heaven just can't read it.`, `Your choice counted, Ming. Heaven simply can't read what you write in steel.`, `*She thinks about that.* “Can't read it.” *A slow grin.* “Then every blade I make is a letter it can't read. I like that.”`, `Steel as a secret language. Heaven's illiterate. Ha!`, { trust: 2, affection: 1 }],
          ["intimate", `Make one only you and I can read.`, `Then make something only you and I can read.`, `*She looks at you sideways.* “Only us.” *Her fingers trace the shaft.* “I already did. Your sword. There's a fold in the guard.” *She won't say what it does.* “You'll find out on the day.”`, `He'll find out on his worst day. That's when I want to be there.`, { affection: 3 }],
        ],
        [
          `*She stands, holding the copied halberd like evidence.* “Right. Heaven copies. Heaven edits.” *Her jaw sets.* “What do I do about it, Sovereign? I've got a guild, an anvil, two hands and a grudge.”`,
          ["noble", `Put a flaw only you can see in every blade.`, `Put a flaw only you can see into every blade you make. Heaven can't use what it can't read.`, `*She wipes her hands on her apron, slowly, twice.* *Then she laughs, big and warm and terrible.* “A signature.” *She slams the halberd into the ground like a banner.* “Every Yan blade, flawed on purpose, in a way that's mine. Let Heaven try to copy THAT.”`, `My hand in every blade. Heaven will never hold one again without me holding it too.`, { trust: 3, affection: 2 }, { setFlag: "yanming_life_signature_flaw" }],
          ["villain", `Melt the copy. Forge it into a nail for Heaven's door.`, `Melt the copy down and forge it into a nail for Heaven's door.`, `*She whoops.* “A NAIL.” *She's already hauling the halberd to the forge.* “Big one. Ugly. With my flaw in it.” *Over her shoulder:* “And every blade after, the same. My flaw, forever.”`, `A nail for the sky's coffin. He thinks like a smith when he's angry.`, { awe: 3, corruption: 2 }, { setFlag: "yanming_life_signature_flaw" }],
          ["charm", `Hang it in the Pavilion. Label it “Forgery.”`, `Hang it in the Inner Pavilion with a plaque: “Forgery. Heaven, c. Ch. XI.”`, `*She laughs so hard she has to sit back down.* “A plaque!” *She wipes her eyes.* “Qing Mo will want to write it.” *She thinks.* “...I'll let her. Then I'll put my flaw in the plaque.”`, `Heaven's best work, hung up as a joke. He makes the end of the world funny.`, { affection: 3 }],
        ],
      ]
    ),
    talk(
      "yanming_life09",
      "Heirlooms",
      { afterTalk: "yanming_life08", restHours: 36 },
      "Yan Ming has decided what she'll leave behind. It is loud, it is full of apprentices, and it has your name on it somewhere, in soot.",
      [
        [
          `*Dawn at the forge. Ten new apprentices stand in a terrified line while Yan Ming walks it, thumbing their hands like she thumbs yours.* “Soft. Soft. Promising. Soft. Oh, you've hit something before.” *She sees you at the door and grins.* “My first class, Sovereign. Tell them I'm nice.”`,
          ["charm", `She's very nice. Run.`, `She's very nice. Run while you can.`, `*Two apprentices actually bolt. Yan Ming roars with laughter.* “Eight! Good. The ones who stay are the ones I want.”`, `He scared off my weak ones. Free sorting. I love him.`, { affection: 3 }],
          ["noble", `She's the best smith alive. Listen to her.`, `She's the best smith alive. Listen to every word she says.`, `*The apprentices straighten as one. Yan Ming flushes under the soot.* “Don't say that in front of them. They'll expect things.” *Pleased:* “...I'll live up to it.”`, `Best smith alive. In front of my students. He says it like a plain fact.`, { trust: 2, affection: 2 }],
          ["villain", `Those who fail her answer to me.`, `Those who fail her answer to me personally.`, `*The line goes white. Yan Ming bites back a grin.* “Don't threaten my apprentices.” *A soot-black thumb rubs her jaw.* “...Do it again tomorrow. They worked twice as hard.”`, `He loaned me his menace. Very romantic. Very useful.`, { awe: 2 }],
          ["noble", `Some of them came from the Citadel's chains.`, `I recognise some of these faces. From the Citadel's chains.`, `*She nods, quiet.* “Three of them. Grandchildren of the old woman with the scarred hands.” *She looks at the bell hanging over the forge, the one made of melted chain.* “They ring it every morning. Nobody told them to.”`, `Their grandmother was chained. They ring the bell. That's the inheritance I want.`, { trust: 3, affection: 1 }, { req: { flag: "yanming_life_smiths_freed" } }],
        ],
        [
          `*Midday. She sits on the forge step with a ledger open on her knees, scowling at it.* “I'm writing it down. Everything. Folds, quenches, the way you listen to steel.” *She taps the page.* “A book. Me. Who'd have thought.” *She chews the brush.* “What do I call it?”`,
          ["noble", `“The Yan Fold.” Simple. Lasting.`, `“The Yan Fold.” Simple, and it'll last.`, `*She writes it on the cover, slowly, carefully.* “The Yan Fold.” *She looks at it.* “My master's name was Yan too. It's his as well.” *Her voice catches.* “Good. Both of us.”`, `His name and mine on one book. He gave me that without knowing.`, { trust: 3, affection: 1 }],
          ["charm", `“Soot and Shouting: A Smith's Life.”`, `“Soot and Shouting: A Smith's Life.”`, `*She howls.* “That's the true title!” *She writes it underneath, smaller.* “Subtitle. Qing Mo can put the respectable one on the spine.”`, `He knows me down to the subtitle.`, { affection: 3 }],
          ["intimate", `“For the Sovereign's Hands.”`, `“For the Sovereign's Hands.”`, `*She goes red.* “That's private.” *She hides the ledger against her chest.* “...I'll put it on the dedication page. Small. Nobody reads those.”`, `He wants to be in the front of my book. He's already in every page.`, { affection: 3 }],
          ["villain", `Leave out the flaw. Keep that one secret.`, `Write everything except the signature flaw. That dies with you.`, `*She looks up sharply, then nods.* “Except that.” *She closes the book on her thumb.* “The guild gets the folds. Only my hands get the flaw.” *A grin.* “Heaven can steal the book. It'll still be illiterate.”`, `My secret, in my hands only. He'd guard it with his life. He'd better.`, { awe: 2, trust: 2 }, { req: { flag: "yanming_life_signature_flaw" } }],
        ],
        [
          `*Evening, under the anvil-light of the Pavilion. She unties the consort's phoenix ribbon from her hammer haft and turns it over.* “When I'm gone, someone gets this hammer.” *She looks at you.* “And the ribbon. And whatever I've built.” *Uncertain:* “Who, Sovereign? I've never had anything worth leaving.”`,
          ["noble", `Your best apprentice. The one who stays.`, `Your best apprentice. The one who stays longest.`, `*She nods slowly.* “The one who stays.” *She reties the ribbon.* “I'll know them when they come back after I yell. Everyone worth anything comes back after I yell.”`, `An heir from my own fire. I'll make them better than me. Then I'll yell at them.`, { trust: 3 }],
          ["intimate", `Nobody. You're not going anywhere.`, `Nobody, Ming. You're not going anywhere. Not for a very long time.`, `*She laughs, but her eyes are bright.* “Not anywhere.” *She leans into you.* “Then I'll leave it to you, when I'm two hundred and grumpy. You'll be lost without me.”`, `He talks about forever like it's a plan. With him maybe it is.`, { affection: 4 }],
          ["charm", `The guild hall. Hang it over the door.`, `Hang it over the guild hall door. Let every smith bow to it.`, `*She snorts.* “Bow to a hammer.” *Then she considers it.* “...With the ribbon. The concubine's hammer.” *A slow, pleased grin.* “Yes. Let them wonder.”`, `My hammer over a guild hall. Furnace Town girl. Ha.`, { affection: 2, trust: 1 }, { req: { flag: "yanming_life_guild" } }],
        ],
      ]
    ),
    talk(
      "yanming_life10",
      "What the Pen Is Made Of",
      { afterTalk: "yanming_life09", restHours: 48, minChapter: 13 },
      "Yan Ming has seen the Pen of Heaven with a smith's eyes. She has opinions about its balance, and about what you should do with your hands now.",
      [
        [
          `*In the library beyond the sky, while everyone else wept over their books, Yan Ming went straight to the Scribe's desk to look at the Pen of Heaven.* *Now, back at the forge, she's drawing it from memory on the anvil in chalk.* “Black bamboo, I thought. It's not. It's folded. Ten thousand folds.” *She looks at you, eyes enormous.* “Someone forged it, Sovereign.”`,
          ["noble", `Then someone can unforge it.`, `Then whatever was forged can be unforged.`, `*She stares at the chalk.* “Unforged.” *Slowly, she nods.* “Every fold has a seam. Every seam has a way back.” *She grins.* “Heaven's tool is just a tool.”`, `Heaven used a smith. Somewhere, once, a smith made that. That's my trade at the top of the sky.`, { trust: 3 }],
          ["charm", `You want to forge a better one.`, `You want to forge a better one. Admit it.`, `*She tries to look offended and grins instead.* “Better balanced. It's top-heavy.” *She erases a line.* “Heaven's been writing with a bad pen for ten thousand years. No wonder its stories are terrible.”`, `He knows my sin. Professional envy, at Heaven's desk.`, { affection: 3 }],
          ["villain", `Then it has a flaw. Find it.`, `Then it has a flaw. Find it, Ming.`, `*Her chalk stops.* “A flaw.” *She studies her own drawing like a battle map.* “Fold nine thousand nine hundred and ninety. There. It'd crack there.” *She looks up, terrible and thrilled.* “I could break Heaven's pen with my hammer.”`, `He asked me to find Heaven's weak point. I found it. In chalk.`, { awe: 3, corruption: 1 }],
          ["noble", `It's broken now. You saw it snap.`, `It's broken now, Ming. You heard it snap like a spring thaw.`, `*She nods.* “Fold nine thousand nine hundred and ninety.” *A satisfied smile.* “That's where it went. I knew it would.” *She wipes the chalk away.* “Good riddance to bad metalwork.”`, `It broke right where I said it would. I'm insufferable now. Forever.`, { trust: 3, righteous: 1 }, { req: { flag: "ending_pen_broken" } }],
          ["villain", `I swallowed the Script. The pen's just scrap.`, `I swallowed the Script, Ming. The pen's just scrap now.`, `*She whistles.* “Scrap.” *She looks at you, then at the chalk drawing, and shrugs.* “Then I'm having it. For the guild museum. Label: 'Heaven's, formerly.'”`, `He ate the sky. I get the leftovers. Fair division of labour.`, { awe: 2, demon: 1 }, { req: { flag: "ending_script_devoured" } }],
          ["charm", `It's in my sleeve. Want to rebalance it?`, `It's in my sleeve, Ming. Want to rebalance it for me?`, `*Her jaw drops.* “In your…” *She grabs your sleeve, then lets go as if burned.* “...Later. When nobody's watching. I'll fix the balance and nobody will ever know.”`, `He kept the pen and he's letting me fix it. That's trust. Terrifying trust.`, { affection: 3, trust: 1 }, { req: { flag: "ending_pen_kept" } }],
        ],
        [
          `*She wipes the chalk from her hands slowly.* “I saw my book too. In the library.” *She doesn't look up.* “In Heaven's draft I died at the halberd's forging. Burned. Alone. Twelfth bell never rang.” *She cocks her head at the bell.* “I didn't tell anyone.”`,
          ["intimate", `You're telling me. That counts.`, `You're telling me now. That counts, Ming.`, `*She lets out a breath and leans into you, heavy and warm.* “It counts.” *Into your shoulder:* “The bell rang. Three times. You finished the sentence.”`, `He makes the bad pages lighter just by standing next to them.`, { affection: 4 }],
          ["noble", `The twelfth bell rang. Every morning it rings.`, `The twelfth bell rang. It rings every morning over this sect.`, `*She looks up toward its tower.* “Every morning.” *A long breath.* “Heaven wrote me silent. I'm the loudest woman on this mountain.” *A wet laugh.* “Take that.”`, `The bell's my answer to my own book. He knew that before I did.`, { trust: 3, affection: 1 }],
          ["villain", `Heaven wrote wrong. It always did.`, `Heaven wrote you wrong, Ming. It wrote all of us wrong.`, `*She snorts.* “Bad smith, bad writer.” *She picks up her hammer.* “I'll never trust anything I didn't forge myself again. Except you.” *Pause.* “You I didn't forge. Somehow I trust you anyway.”`, `He was never in Heaven's draft for me. That's why he's in mine.`, { awe: 1, affection: 2 }],
        ],
        [
          `*She sets the hammer on the anvil, ribbon and all, and stands in front of you with her soot-dark hands open.* “I spend my whole life making things for other people's hands.” *Her voice is low and warm.* “Tonight I want to make something just for mine. Come here, Sovereign. Let me forge a memory.”`,
          ["intimate", `Then forge it slowly.`, `Then forge it slowly, Ming. We have time now.`, `*She laughs softly.* “Time.” *She banks the coals with one hand and pulls you down with the other, onto the old leather apron spread before the anvil, the forge-light gold on both of you.*`, `Time. Finally, time. I'll spend it all on this.`, { affection: 4, trust: 1 }, { fade: true }],
          ["charm", `Ring the bell first. Three times.`, `Ring the bell first. Three times. You know why.`, `*She laughs, and her eyes fill.* *She rings the little forge bell, three clean notes, and on the third she's already tugging you down by the collar.* “Once for him. Once for me.” *Against your mouth:* “Once for us. There. Finished it myself.”`, `I finished the sentence. He let me. Finally.`, { affection: 4 }, { fade: true }],
          ["noble", `Let me make something for yours instead.`, `Let me make something for your hands for once. Sit.`, `*She stares as you pick up the hammer.* “You'll ruin it.” *You do, a little. She laughs until she cries, and keeps the bent, ugly little ring you make her on a cord around her neck, and never takes it off.*`, `A crooked ring from the Sovereign of Cloudpeak. Worst work I ever saw. I'll wear it forever.`, { trust: 3, affection: 3 }],
        ],
      ]
    ),
  ],
  // ===================================================================================
  // TIE SHAN · Sworn Brother — few words, deadpan, food is love; calls you "little brother"
  // New flags: tieshan_life_redcinder_split / tieshan_life_stays_gate (Redcinder or the gate),
  // tieshan_life_courting_lu (Widow Lu's pickles), tieshan_life_gate_watch (the shield school).
  // ===================================================================================
  tieshan: [
    talk(
      "tieshan_life01",
      "Two Hundred Bowls",
      { minMilestones: 5, restHours: 24 },
      "Tie Shan asked his brother about Redcinder, and got an answer. The stew was, as always, excellent.",
      [
        [
          `*The Spirit Kitchen at dawn, steam to the rafters. Tie Shan stands over a cauldron the size of a well with a ladle like an oar.* “Taste.” *He holds out a spoon without looking.* “Two hundred bowls. Feast day. If it's bad, two hundred people know I failed.”`,
          ["noble", `It's perfect. As always.`, `It's perfect, elder brother. As always.`, `*He grunts.* “Liar.” *He tastes it himself, adds a pinch of something.* “Now it's perfect.” *Knock, knock on the cauldron.* “Good guess, though.”`, `He'd say it was perfect if it was boiled boots. Good brother. Bad taster.`, { affection: 2, trust: 1 }],
          ["charm", `Needs more ginger. Don't hit me.`, `Needs more ginger. Please don't hit me with the ladle.`, `*He stares at you.* *He tastes it.* *Long pause.* “...More ginger.” *He adds it.* “You can stay.”`, `Little brother has a tongue. Didn't know. Useful.`, { affection: 3 }],
          ["villain", `I'll tell the two hundred it was mine.`, `If it's bad, I'll tell the two hundred I made it.`, `*The ladle stops.* “You'd take the blame for my stew.” *He looks at you the way he looks at a wall: for where it will hold.* “That's the worst thing anyone's ever offered me.” *He's smiling. Barely.*`, `He'd lie to a feast for me. Terrible. Brothers.`, { awe: 1, affection: 2 }],
        ],
        [
          `*Later, the feast fed, he sits on an upturned barrel peeling a turnip with a knife too small for his hands.* “Granny Pei wrote again. Redcinder's got roofs now. A wall. A well.” *Peel.* “She asked if I'd come home.” *He doesn't look up.* “Told her I'd ask my brother.”`,
          ["noble", `It's your home. You should see it.`, `It's your home, brother. You should see it with roofs on.`, `*He nods slowly.* “With roofs.” *Peel.* “Last time I saw it, it was ash. I carried two kids out of it.” *Pause.* “They're grown. One's a smith.”`, `He'd let me go. Course he would. That's what makes it hard.`, { trust: 3 }],
          ["intimate", `What do you want? Not Granny Pei.`, `What do you want, elder brother? Not Granny Pei. You.`, `*The knife stops.* *He looks at the turnip for the length of a quiet watch.* “Never asked myself.” *He sets it down.* “Want both. Can't have both. Thought you'd know a trick.”`, `He asked what I want. Nobody's asked since the war.`, { affection: 3, trust: 1 }],
          ["charm", `The gate would fall apart. I'd starve.`, `The gate would fall apart without you. Worse, I'd starve.`, `*He snorts.* “You'd eat Spirit Kitchen rice like a disciple.” *He resumes peeling.* “...True, though. Gate needs knocking. Somebody's got to.”`, `He'd miss my cooking. Good. That's how I know he means it.`, { affection: 2 }],
        ],
        [
          `*He finishes the turnip and sets the knife down, square to the table edge.* “So. Little brother. Redcinder or the gate?”`,
          ["noble", `Both. Spring there, winter here.`, `Both. Spring and summer in Redcinder, autumn and winter at the gate.`, `*He thinks about it like a march plan.* “Seasons.” *Knock, knock on the table.* “Planting there, snow here. Wall gets me when walls matter most.” *He nods once.* “That's a trick. Good trick.”`, `Half a year each. I get a home and a brother. Didn't know you could do that.`, { trust: 3, affection: 2 }, { setFlag: "tieshan_life_redcinder_split" }],
          ["intimate", `Stay. I'm selfish. I need you here.`, `Stay. I'm selfish about it, brother. I need you at the gate.`, `*He holds your gaze.* “Selfish.” *A slow, rare smile.* “Haven't been needed in a while. Not like that.” *He stands, knocks twice on your shoulder.* “Staying. I'll write Granny Pei. She'll understand. She'll send pickles.”`, `He needs me. Said it plain. I'll hold the gate till I'm a stone in it.`, { affection: 4 }, { setFlag: "tieshan_life_stays_gate" }],
          ["villain", `Bring Redcinder here. We have room.`, `Bring Redcinder here, then. Cloudpeak has land and walls enough.`, `*He blinks.* “Move a town.” *He considers.* “Granny Pei'd never leave her well.” *Pause.* “...She might, for a better well.” *He rubs his beard.* “I'll ask. You build the well.”`, `Move a whole town for one old soldier. He thinks too big. I like it.`, { awe: 2, affection: 1 }, { setFlag: "tieshan_life_stays_gate" }],
        ],
      ]
    ),
    talk(
      "tieshan_life02",
      "The Grey Ford Road",
      { afterTalk: "tieshan_life01", restHours: 36 },
      "The grain reached Grey Ford. So did a band of starving deserters, and Tie Shan dealt with them his way, with your help.",
      [
        [
          `*Grain carts on the old Grey Ford road, Cloudpeak banners on every one. Tie Shan drives the lead cart himself, shield on his back.* “Twenty years ago these carts never came.” *He clicks his tongue at the oxen.* “Every time I drive this road I check the hills. Habit.”`,
          ["noble", `This time they come. Every season.`, `This time they come, brother. Every season, without fail.`, `*He nods.* “Every season.” *He doesn't stop checking the hills.* “Still checking. Habit's slower than truth.”`, `Every season. He made it true. I'm still learning to believe it.`, { trust: 3 }],
          ["villain", `Check them. Someone's on the ridge.`, `Keep checking. There's someone on the ridge, left side.`, `*He doesn't turn his head. He just shifts the shield off his back onto his arm.* “Saw 'em. Twelve. Bad boots.” *He clicks at the oxen.* “Hungry, not mean. Yet.”`, `He sees the same ridge I see. Good. Two sets of eyes.`, { awe: 2 }],
          ["noble", `Your name's on these carts. Like you asked.`, `Your name's on every one of these carts, brother. Like you wanted.`, `*He touches the painted characters on the cart side: TIE SHAN, CLOUDPEAK.* “Granny Pei cried when the first one came.” *He clears his throat.* “So did I. Don't tell.”`, `My name on the rations that didn't come. He made a debt into a promise.`, { trust: 3, affection: 1 }, { req: { flag: "tieshan_rations_sent" } }],
        ],
        [
          `*At the ford, twelve men in ragged legion grey step out of the reeds, spears shaking. Deserters, starving. Their captain is younger than Tie Shan's shield.* “Leave the carts.” *His voice cracks.* “Please.”`,
          ["noble", `Feed them. Then talk.`, `Feed them first, brother. Then talk.`, `*Tie Shan is already off the cart with a sack of millet.* “Pot.” *He points at a deserter.* “Fire.” *Another.* “Sit.” *Within an hour twelve deserters are eating stew on the riverbank and crying into it.*`, `Same order I'd have given. Little brother learns fast.`, { trust: 3, righteous: 2 }],
          ["villain", `Disarm them. Then decide.`, `Take their spears first. Then decide what they're worth.`, `*Tie Shan walks forward, shield up, and simply takes the captain's spear out of his hands.* “Mine now.” *He hands it back, butt first.* “Now it's a loan. Sit.”`, `He'd have broken them. I'd rather borrow them. Both work.`, { awe: 2 }],
          ["intimate", `You know them. What would you want, back then?`, `You were them once, brother. What would you have wanted?`, `*He stops.* “Food.” *A long breath.* “And somebody to say it wasn't my fault.” *He walks to the captain.* “Not your fault, boy. Sit down. Eat.”`, `He knew. He saw me in the reeds twenty years ago.`, { affection: 3, trust: 1 }],
        ],
        [
          `*Night at Grey Ford. The deserters sleep in a heap by the fire. Tie Shan sits up watching them, the way he watches everything.* “Their marshal stopped paying them. Same as mine.” *Knock, knock on his shield.* “What do we do with twelve hungry spears, little brother?”`,
          ["noble", `Bring them home. Cloudpeak needs gate guards.`, `Bring them home. The gate needs guards, and they need a wall.`, `*He nods slowly.* “Gate guards.” *He looks at the sleeping heap.* “I'll teach them. Shield first. Knocking second.” *A rare grin.* “They'll hate me.”`, `Twelve boys with a wall to stand on. That's what I needed, once.`, { trust: 3, affection: 1 }],
          ["villain", `Send them back with grain. Let their marshal explain.`, `Send them back to their camp with grain on their backs. Let their marshal explain why we fed them.`, `*His eyebrows lift.* “Shame him with millet.” *He thinks it over.* “His whole legion'd desert to us by spring.” *A slow nod.* “That's mean. Good mean.”`, `Feed the enemy till the enemy comes over. He does war like a farmer.`, { awe: 2, demon: 1 }],
          ["charm", `Ask them what they can cook.`, `First, find out which of them can cook.`, `*He actually laughs.* “Priorities.” *He kicks the nearest boot.* “You. Cook?” *Mumbled yes.* “Good. You're promoted.”`, `He gets it. Army runs on its stomach. So does a brotherhood.`, { affection: 3 }],
        ],
      ]
    ),
    talk(
      "tieshan_life03",
      "Who Ate More",
      { afterTalk: "tieshan_life02", restHours: 24 },
      "Twenty years after Grey Ford, a verdict on the last ration has been handed down. Neither old soldier accepts it, which is the point.",
      [
        [
          `*The back room of the Spirit Kitchen, late. Tie Shan and Marshal Yan Feiyan sit across a barrel with a jar of sorghum spirit between them, both red-faced.* “He ate more,” says Yan Feiyan. “I ate less,” says Tie Shan. *They look at you in unison.* “Settle it.”`,
          ["noble", `Tell me the story. Both of you.`, `Tell me the whole story, both of you, and I'll judge.`, `*They talk over each other for half an hour: the last ration, the rain, the dead horse, the boot one of them boiled.* *By the end they're both laughing and neither remembers who's arguing what.*`, `Brother let us tell it. All of it. First time it was funny.`, { trust: 2, affection: 2 }],
          ["villain", `I already know. I've seen the threads.`, `I already know the answer. I've seen your threads.`, `*Both men go silent.* *Yan Feiyan:* “...You wouldn't.” *Tie Shan:* “He would.” *They pour you a cup to bribe you into silence.*`, `He's holding the truth hostage for wine. Proper villain. Proper brother.`, { awe: 2, affection: 1 }],
          ["charm", `Whoever drinks less tonight ate more then.`, `Easy. Whoever drinks less tonight clearly ate more then.`, `*Two old soldiers look at the jar, then at each other, then reach for it at the same time.* *Disaster ensues.*`, `That's a trap. We both walked into it. Proud of him.`, { affection: 3 }],
        ],
        [
          `*Two jars later Yan Feiyan is asleep under the barrel. Tie Shan stares at the candle.* “He was starving his legion to feed mine, that week. I found out after.” *Quietly:* “I tell everyone he ate more so nobody knows he gave it away.”`,
          ["noble", `Then let him keep winning the argument.`, `Then let him keep winning the argument. Forever.`, `*He nods.* “Forever.” *He pulls a blanket over Yan Feiyan.* “That's the plan. He'll die thinking I'm a liar. Good.”`, `Some lies are a wall around a man. Brother understands.`, { trust: 3 }],
          ["intimate", `You should tell him you know.`, `You should tell him you know, brother. Twenty years is long enough.`, `*He chews on it like tough meat.* “Twenty years.” *He looks at the sleeping marshal.* “...Tomorrow. Sober. You come.” *Knock, knock on the barrel.* “In case he hits me.”`, `Brother wants me to say the soft thing. Hard to say soft things.`, { affection: 3, trust: 1 }],
          ["villain", `Keep it. A debt unpaid keeps him loyal.`, `Keep it to yourself. A debt unspoken keeps a man close.`, `*He frowns at you.* “That's a cold thing to say about a friend.” *Pause.* “True, though.” *He drinks.* “Not why I keep it. But true.”`, `He sees the angle. I see the man. Between us we see everything.`, { awe: 1, affection: 1 }],
        ],
        [
          `*He pours you the last cup and holds his own up.* “To who ate more.” *He looks at you over it.* “Little brother. Who'd you give your last ration to? Ever?”`,
          ["noble", `I fed students once. It didn't help.`, `I fed students once, long ago. Longer than you'd guess. It didn't save them.`, `*He sets the cup down.* “Didn't help.” *He knocks twice on your shoulder.* “Helped them. For a while. That's all a ration does.” *He drinks.* “Then you go get more.”`, `He carries a lot of empty bowls from somewhere he won't name. I'll keep his full.`, { trust: 3, affection: 2 }],
          ["charm", `You. Every feast day. Watch.`, `You, elder brother. Every feast day. Watch me do it.`, `*He snorts into the cup.* “You eat like a scholar. Two bites.” *But his ears are red.* “...Thanks.”`, `He'd go hungry for me. He shouldn't. He would.`, { affection: 3 }],
          ["villain", `Nobody. I eat first, then share.`, `Nobody. I eat first. Then I make sure there's enough.`, `*He considers that.* “Commander's way.” *He nods slowly.* “Eat first so you can think. Then feed everyone.” *He drinks.* “Right. Not nice. Right.”`, `He's honest about being hard. That's softer than most men manage.`, { awe: 2 }],
        ],
      ]
    ),
    talk(
      "tieshan_life04",
      "The Butcher's Stew",
      { afterTalk: "tieshan_life03", restHours: 48, minChapter: 9 },
      "Tie Shan made the headsman stew. Nobody died. The sect is treating this as the greatest diplomatic triumph of the age.",
      [
        [
          `*After the coup in the Velvet Abyss, Yan Luo comes up to Cloudpeak with the Abyss's blood still on his cuffs and the look of a man who hasn't slept in a week. Tie Shan watches him cross the courtyard.* “Butcher's not eating.” *He says it like a battle report.* “Three days. I counted.”`,
          ["noble", `Then feed him. You feed everyone.`, `Then feed him. You feed everyone else in this sect.`, `*He scowls.* “He's not everyone. He's the butcher.” *Pause.* “...Three days, though.” *He's already reaching for the big pot.*`, `Feed the butcher. Brother's right. Hate that.`, { trust: 2, affection: 1 }],
          ["charm", `You counted. You care.`, `You counted the days, brother. You care.`, `*He glares.* “I count everything. Doors. Walls. Butchers.” *He turns away.* “...Mutton or pork. Which does a headsman eat?”`, `Caught. Little brother's too clever by half.`, { affection: 3 }],
          ["villain", `Leave him. Hunger makes headsmen sharp.`, `Leave him to it. Hunger keeps a headsman sharp.`, `*He gives you a long, flat look.* “Hunger makes everyone stupid.” *He picks up the pot.* “Seen it. Grey Ford. Stupid and mean. Don't want him stupid. Got an axe.”`, `Brother tests me sometimes. I pass by cooking.`, { awe: 1, trust: 1 }],
          ["noble", `You stood a watch with him. He'll eat with you.`, `You stood a watch with him once. He'll eat with you, if no one else.`, `*He grunts.* “One watch. He counted to three hundred twice.” *He ladles two bowls.* “I'll stand another. With stew.”`, `Shield and axe. One watch makes a habit. Damn it.`, { trust: 3 }, { req: { flag: "tieshan_watch_with_yanluo" } }],
        ],
        [
          `*On the wall at dusk, Tie Shan sets a bowl beside Yan Luo without a word and sits two paces off. The headsman looks at the stew as if it were a sealed verdict.* *The wind goes round the tower twice.* *Yan Luo eats.* *Tie Shan looks at you over the man's head, very pleased with himself.*`,
          ["noble", `Sit with them. Say nothing.`, `Sit down between them and say nothing at all.`, `*Three men on a wall, two of them armed, nobody talking.* *After a while Yan Luo says, “Salt.” Tie Shan passes it. It is, by the sect's later accounting, the longest conversation they have ever had.*`, `Little brother knew. Silence is how we talk.`, { trust: 3 }],
          ["charm", `Ask Yan Luo to rate it.`, `Ask Yan Luo to rate the stew. Formally.`, `*Yan Luo sets down his spoon.* “Verdict: guilty of excellence. Sentence: second bowl.” *Tie Shan turns purple with pride and pretends to cough.*`, `Butcher liked it. Said guilty. Best review I ever got.`, { affection: 3 }],
          ["villain", `Ask what the Abyss cost him.`, `Ask Yan Luo what the coup cost him.`, `*Yan Luo's spoon stops.* “Eleven heads. Three I was sure of.” *Tie Shan says nothing for the time it takes a stew to come to the boil.* *Then he takes the headsman's empty bowl and fills it again.* “Eat. Then tell me the eleven.”`, `He makes the butcher talk. I make him eat. Between us, he lives.`, { awe: 1, trust: 2 }],
        ],
        [
          `*Yan Luo goes to sharpen his blade. Tie Shan sits on with you, cleaning the pot with a rag.* “Abyss is quiet now. Ye Xuan's story's over.” *He scrubs.* “Every one of these heroes, someone raised him. Fed him. Like I fed the war-god.” *He stops.* “Who fed Ye Xuan, little brother?”`,
          ["noble", `Cardinal Yin. Badly. For a purpose.`, `Cardinal Yin. Badly, and only to use him.`, `*He nods, grim.* “Fed him to sell him.” *He goes back to scrubbing harder.* “Worst thing a man can do with a kid. Seen it in the legions.”`, `Fed to be eaten. Like the war-god. Like the boy at Ashfall. Not again.`, { trust: 2, righteous: 1 }],
          ["villain", `I did, in the end. Ask what I harvested.`, `In the end, I did. Ask me what I harvested.`, `*He's quiet.* “You took it.” *Scrub.* “His luck.” *He looks at you, not angry, just heavy.* “Hope you eat it well, little brother. Waste would be worse.”`, `Brother eats what Heaven grew. I won't judge. I'll make sure he's not wasteful.`, { awe: 2 }, { req: { flag: "ye_xuan_harvested" } }],
          ["intimate", `You'd have fed him right.`, `If you'd raised him, he'd have turned out fine.`, `*His hands stop.* *He looks at the pot.* “Didn't do so well with Duan Lie.” *Knock, knock on the rim.* “...Better than Heaven did, though.”`, `Brother thinks I did right by the boy. On bad nights I need that.`, { affection: 3 }],
        ],
      ]
    ),
    talk(
      "tieshan_life05",
      "Pickles From Redcinder",
      { afterTalk: "tieshan_life04", restHours: 48 },
      "A jar of pickles has been answered. Tie Shan may be the slowest courting man in the Nine Provinces, but he is courting.",
      [
        [
          `*A crate arrives from Redcinder: twelve jars of pickled radish, each wrapped in cloth and labelled in the same neat hand. Tie Shan opens one, smells it, and goes the colour of a boiled crab.* “Widow Lu.” *He closes it very fast.* “Granny Pei's niece. She makes... pickles.”`,
          ["charm", `Twelve jars. That's not pickles, brother.`, `Twelve jars, elder brother. That's not pickles. That's a siege.`, `*He stares at the crate.* “It's pickles.” *He looks at it longer.* “...It's a lot of pickles.” *His ears are scarlet.* “Shut up, little brother.”`, `Little brother sees too much. Like Fate Sight. But for pickles.`, { affection: 3 }],
          ["noble", `She's thinking of you. That's kind.`, `She's thinking of you, and she wants you to know. That's kind.`, `*He holds a jar in both hands like a wounded bird.* “Kind.” *He sets it on the shelf, label out.* “She lost her husband in the ash. I carried her boy out. That's all.”`, `That's all. That's all it was. Twenty years ago. Twelve jars.`, { trust: 2, affection: 1 }],
          ["villain", `What did you send her last time?`, `And what did you send her last time, brother?`, `*Long pause.* “...A goat.” *Pause.* “Carved. Wood.” *Pause.* “Four.”`, `Caught. Four goats. I'm a coward with a knife.`, { awe: 1, affection: 2 }],
        ],
        [
          `*He sits down heavily on the crate.* “Fifty years old. Face like a shield. Knock on every wall.” *He looks at his big scarred hands.* “Never courted anyone. Only knew marching and cooking. What does a man do?”`,
          ["noble", `What you do best. Show up. Every season.`, `What you do best. Show up, every season, and keep showing up.`, `*He thinks about it.* “Like the carts.” *He nods slowly.* “Every season. No missing.” *Knock, knock on the crate.* “That I can do.”`, `Courting is a supply line. Why didn't anyone tell me?`, { trust: 3 }],
          ["charm", `Cook for her. You'll win in one bowl.`, `Cook for her. One bowl of your stew and she's yours.`, `*He snorts.* “She cooks better than me.” *Pause.* “Pickles are good.” *Pause.* “...Maybe one bowl. Ginger.”`, `Ginger. Little brother's ginger. I'll steal it.`, { affection: 3 }],
          ["intimate", `Tell her the truth. Plain, like you do.`, `Write to her plainly. The way you say everything else.`, `*He takes out a scrap of paper and a stub of charcoal and writes one line, slowly, and shows you: “Pickles are good. Can I come in spring?”* *He looks at you, terrified.* “Too much?”`, `One line. Took me twenty years to write it.`, { affection: 3, trust: 1 }],
        ],
        [
          `*He holds the folded note like a live coal.* “If I send this, it's sent.” *He looks at the crate, at you, at the gate.* “Little brother. Do I send it?”`,
          ["noble", `Send it. I'll drive the cart.`, `Send it. I'll drive the cart myself if you lose your nerve.`, `*He breathes out.* “Drive it yourself.” *He tucks the note into the crate's empty slot.* “Sect Master delivering pickle letters. She'll think I'm somebody.” *A small, terrified grin.*`, `Sent. Gods help me. Spring.`, { trust: 3, affection: 2 }, { setFlag: "tieshan_life_courting_lu" }],
          ["charm", `Send it with a fifth goat.`, `Send it with a fifth goat. She'll need a full set.`, `*He laughs, a big surprised bark.* *That night he carves a fifth goat, bigger than the others, with a ribbon around its neck.* “Five.” *He packs it with the note.* “That's a herd. That's serious.”`, `A herd. Little brother makes everything easier by making it funny.`, { affection: 3 }, { setFlag: "tieshan_life_courting_lu" }],
          ["villain", `Wait. Let her send thirteen jars first.`, `Wait. Let her send a thirteenth jar first. Make her come to you.`, `*He frowns.* “Make her wait?” *He looks at the note.* “Waited twenty years. She waited twenty too, maybe.” *He puts it in his chest pocket, over his heart.* “Next season. Not this one.”`, `Brother said wait. Brother's usually right. Not always about pickles.`, { awe: 1, trust: 1 }],
        ],
      ]
    ),
    talk(
      "tieshan_life06",
      "Thin Gruel in the Clouds",
      { afterTalk: "tieshan_life05", restHours: 36, minChapter: 9 },
      "The Cloud Legions ate thin gruel for a hundred years. Since Tie Shan visited the Citadel, they don't.",
      [
        [
          `*In the Upper Citadel, the Cloud Legions' mess hall: white marble, gold trim, and bowls of grey gruel so thin you can read through it. Tie Shan stands in the doorway and doesn't move.* “This is what they fed them.” *His voice is very quiet.* “Hundred years. Gold on the walls. Water in the bowls.”`,
          ["noble", `Then we feed them. Starting today.`, `Then we feed them properly. Starting today.`, `*He's already rolling up his sleeves.* “Today.” *He walks into the kitchen like a general into a lost battle.* “Who's in charge here? You. Out.”`, `Same as Grey Ford. Same as always. Somebody stops paying, somebody else starves.`, { trust: 3, righteous: 2 }],
          ["villain", `The Tribunal ate gold. Make them pay for it.`, `The Tribunal ate off gold plates. Let's send them the gruel.`, `*He considers it, grim.* “Bowl for each elder.” *He nods.* “Same size. Same water.” *A pause.* “And then we cook for the legions anyway.”`, `Brother wants the Tribunal to taste it. Fair. Then we feed the boys.`, { awe: 2, demon: 1 }],
          ["intimate", `You've seen this before. Talk to me.`, `You've seen this before, brother. Talk to me.`, `*He nods slowly, which is most of a sentence for him.* “Grey Ford.” *He touches the rim of a bowl.* “Same bowls. Every army's the same bowls.” *He looks at you.* “I swore no boy of mine eats this again. Didn't think I'd find it in Heaven.”`, `Brother lets me be angry. Then he hands me a ladle.`, { affection: 3, trust: 1 }],
        ],
        [
          `*Ling Xiao appears at the kitchen door, marshal's cloak and all, and stares at Tie Shan elbow-deep in a cauldron.* “My men say the Sovereign's general is cooking for them.” *He sounds baffled.* “Is this a strategy?”`,
          ["noble", `It's the oldest one. Ask him.`, `It's the oldest strategy there is. Ask him.`, `*Tie Shan doesn't look up.* “Fed men fight. Starved men run.” *He hands Ling Xiao a ladle.* “Stir.” *Ling Xiao, Marshal of the Cloud Legions and second son of the Star Marquisate, stirs.*`, `Marshal of the Clouds, stirring my pot. Little brother set that up. Good.`, { trust: 2, affection: 1 }],
          ["charm", `It's a seduction. Your legions are his now.`, `It's a seduction, Marshal. Your legions belong to him now.`, `*Ling Xiao looks at the line of soldiers forming outside with their bowls, every one of them grinning.* “...I see.” *A faint, rare smile.* “Then I'd better learn the recipe.”`, `Two old soldiers in a kitchen. Brother makes friends with soup.`, { affection: 3 }],
          ["villain", `It's a reminder of who feeds them now.`, `It's a reminder of who feeds the Cloud Legions now, Marshal.`, `*Ling Xiao's eyes flick to you, measuring.* “Loyalty through the stomach.” *He nods slowly.* “The Patriarch never thought of it. He thought of rank.” *He takes a bowl himself.* “Rank is cold.”`, `Little brother made it political. It's still soup. Soup wins.`, { awe: 2 }],
        ],
        [
          `*Night. Four hundred Cloud Legion soldiers asleep with full bellies. Tie Shan sits on the marble step outside the mess, eating the last bowl himself.* “They thanked me. Every one.” *He stares at the spoon.* “Never thanked anyone for food in my legion. Too busy being grateful it came.”`,
          ["noble", `Then you were owed thanks for twenty years.`, `Then you were owed twenty years of thanks, brother. Take theirs.`, `*He nods slowly, not looking up.* “Twenty years.” *He eats.* “Tastes better with thanks. Didn't know that.”`, `Little brother thinks I'm owed. Maybe. I'll eat it slowly.`, { trust: 3, affection: 1 }],
          ["intimate", `Thank you, brother. For all of it.`, `Thank you, elder brother. For every bowl.`, `*The spoon stops.* *He looks at you.* *Then he puts the bowl down and knocks twice on your shoulder, very gently, and doesn't say anything for a while.*`, `He thanked me. Little brother. Goes in the wall with the good stones.`, { affection: 4 }],
          ["charm", `Next you're teaching them to knock on walls.`, `Next you'll have them knocking twice on every wall in the Citadel.`, `*He snorts.* “Already did. Three of them.” *He finishes the bowl.* “Citadel's walls are bad. Hollow. All show.” *A rare grin.* “Like the Tribunal.”`, `Even Heaven's walls are hollow. I knocked. I'd know.`, { affection: 2, awe: 1 }],
        ],
      ]
    ),
    talk(
      "tieshan_life07",
      "The Boy's Bread",
      { afterTalk: "tieshan_life06", restHours: 48 },
      "Tie Shan has made peace with what became of the boy he fed at Ashfall. The bread is still in the usual place.",
      [
        [
          `*He's baking at midnight, which he never does. Flatbread, the coarse kind soldiers carry. A stack of it cools by the window.* “Duan Lie's bread.” *He doesn't turn around.* “He liked it burnt on one side. Weird kid.”`,
          ["noble", `Bake it. I'll eat the burnt side.`, `Keep baking. I'll eat the burnt side with you.`, `*He grunts and slides a piece across.* *You eat it. It's terrible. He watches you finish it.* “Good brother. Bad taste.”`, `He ate the boy's bread. Burnt side. Didn't make a face. Much.`, { trust: 2, affection: 2 }],
          ["intimate", `You miss him.`, `You miss him, brother.`, `*His hands stop on the dough.* “...Yes.” *A long breath.* “Not the war-god. The boy. The one who ate my bread and asked if the stars were campfires.”`, `Said it out loud. Little brother makes me say things.`, { affection: 3, trust: 1 }],
          ["charm", `You're feeding the whole sect bad bread.`, `You know the whole sect will have to eat this tomorrow.`, `*He looks at the stack.* “...Yes.” *Pause.* “They'll eat it. They love me.” *He bakes another.*`, `They'll eat it because it's mine. That's what family is. Terrible bread.`, { affection: 2 }],
        ],
        [
          `*He sits by the cooling bread with a cup of tea gone cold.* “Whatever I wrote him before Ashfall, or didn't...” *He turns the cup.* “He's where he is now. You saw what the Script made of him at the end.”`,
          ["intimate", `Tell me about the boy. Not the war-god.`, `Tell me about the boy, brother. Not the war-god.`, `*Nothing. Tie Shan is good at nothing.* “Asked if stars were campfires.” *Turn.* “Fell asleep on my shield. Drooled on it.” *A rough laugh.* “Kept the stain. Didn't tell anyone.”`, `Little brother wanted the boy, not the legend. Only one who ever asked.`, { affection: 3, trust: 1 }],
          ["noble", `Whatever happened, you fed him well.`, `Whatever happened after, brother, you fed him well when it mattered.`, `*He nods slowly.* “Fed him.” *He looks at the bread.* “That part I did right. Rest was Heaven's.” *He drinks the cold tea.* “Hard to remember which was which, some nights.”`, `Brother sorts my guilt into piles. Mine and Heaven's. Lighter that way.`, { trust: 3 }],
          ["noble", `He got to rest. You let him.`, `He got to rest at the end, brother. The war-god's battles are over.`, `*He nods slowly.* “Rest.” *He looks at the bread.* “Ten thousand battles, and he never once slept well.” *A breath.* “Sleeps now. Good. Good.”`, `Released. The boy can sleep. I can bake for nobody now.`, { trust: 3, righteous: 1 }, { req: { flag: "duan_lie_released" } }],
          ["villain", `I took his fortune. He's just a man now.`, `I took the war-god's fortune. What's left is a man.`, `*He chews on it like tough meat.* “Just a man.” *He turns the cup.* “Maybe that's what I fed. All along.” *He doesn't look angry. Just tired.* “You didn't waste it?”`, `Brother ate the war-god's luck. I hope it was filling.`, { awe: 2 }, { req: { flag: "duan_lie_harvested" } }],
          ["noble", `He fights for us now. He'll want this bread.`, `He fights on our side now, brother. He'll want this bread.`, `*His head comes up.* “Our side.” *He looks at the stack.* *Then he starts wrapping it in cloth, carefully.* “Burnt side up. He'll know.”`, `The boy's on our wall. I can still feed him. Heaven help me, I can still feed him.`, { trust: 2, affection: 2 }, { req: { flag: "duan_lie_exploited" } }],
          ["intimate", `Your letter mattered. He read it.`, `Your letter mattered. “Your bread's in the usual place.” He read it.`, `*He blinks hard.* “Didn't save him.” *He looks at you.* “...But he knew I was still me. On the day.” *He sets his feet.* “That's what I wanted.”`, `He read it. On the day. That's enough for an old man.`, { affection: 3, trust: 2 }, { req: { flag: "tieshan_told_duan_lie" } }],
          ["noble", `You let him learn it. He learned it.`, `You let him learn it on the day. He did.`, `*He nods slowly, not happy, but steady.* “Hard lesson.” *He looks at the bread.* “I watched his face. He learned.” *Quiet:* “Wish I'd been gentler. Can't unbake bread.”`, `I chose the hard way for him. Brother doesn't let me hide from it. Good.`, { trust: 3 }, { req: { flag: "tieshan_kept_silent" } }],
        ],
        [
          `*He stands, knees cracking, and looks at the bread.* “What do I do with it, little brother? Can't stop baking it. Hands remember.”`,
          ["noble", `Give it to the deserters. Boys like him.`, `Give it to the Grey Ford boys at the gate. Boys like he was.`, `*He sets his feet, as if bracing a shield.* “Boys like him.” *He picks up the stack.* “Burnt side.” *He goes out to the gate barracks, and the next morning twelve young guards are eating terrible bread and grinning.*`, `The bread finds the boys. It always does.`, { trust: 3, affection: 2 }],
          ["intimate", `Keep baking. I'll keep eating.`, `Keep baking it. I'll keep eating it. Burnt side.`, `*He snorts.* “You'll ruin your stomach.” *He knocks twice on your shoulder.* “...Every month, then. One loaf. Yours.”`, `One loaf a month. For my little brother. The boy would've liked him.`, { affection: 4 }],
          ["villain", `Stop baking for ghosts. Bake for the living.`, `Stop baking for a ghost, brother. Bake for the living.`, `*He flinches, just slightly.* *Then he nods.* “Hard.” *He wraps the bread.* “Right, though.” *He looks at the oven.* “Tomorrow I'll bake the good kind. Not burnt.”`, `Brother cut it clean. Hurts less when it's clean.`, { awe: 1, trust: 2 }],
        ],
      ]
    ),
    talk(
      "tieshan_life08",
      "Forty-Three",
      { afterTalk: "tieshan_life07", restHours: 48, minChapter: 11 },
      "After the Echo tide, Tie Shan has decided the gate shouldn't depend on one old man. The Gate Watch has its first recruits.",
      [
        [
          `*The morning after the Echo tide broke on the gate, Tie Shan hands you a practice sword and plants his dented shield in the courtyard.* “Forty-three. Your turn.” *He doesn't smile.* “Dugu's tried forty-two times. You've never tried once. Brothers should.”`,
          ["villain", `Then don't complain when it breaks.`, `Then don't complain when it breaks, elder brother.`, `*He grunts.* “Big talk.” *He sets his feet.* *You hit it with everything. The shield rings like a bell. Holds. He grins.* “Dented. Not broken. Forty-three.”`, `Little brother hit hard. Harder than Dugu. Don't tell her.`, { awe: 2, affection: 1 }],
          ["noble", `I won't break what holds my gate.`, `I won't break the shield that holds my gate.`, `*He looks at you.* “Not asking you to break it. Asking you to try.” *He knocks twice on the rim.* “Trying's how you know it holds.”`, `Brother doesn't want to break me. Has to learn I'm meant to be tested.`, { trust: 2 }],
          ["charm", `I'll aim for the left rivets.`, `I'll aim for the left rivets. Dugu told me.`, `*His eyes narrow.* “She told you.” *He shifts the shield a finger's width.* “Try it, then.”`, `Rivets. Everyone knows the rivets. I'm a famous wall now.`, { affection: 3 }],
        ],
        [
          `*Afterward he sits on the step, rubbing his shield arm.* “Echoes came at night. Hundred heroes Heaven wrote perfect. Wall held.” *He looks at his hands.* “Held because I was on it. What happens when I'm not?”`,
          ["noble", `Then teach others to hold it.`, `Then teach others to hold it the way you do.`, `*He nods slowly.* “Shield school.” *He looks around the courtyard: the Grey Ford deserters drilling, a few Redcinder smiths' sons watching.* “Got the boys. Got the walls.” *Knock, knock.* “Need a name.”`, `Brother sees past me. That's what a sect master does. That's what a brother does too.`, { trust: 3 }],
          ["intimate", `You'll be on it. Always.`, `You'll be on it, brother. You always are.`, `*He shakes his head.* “Fifty. Got maybe a hundred more years.” *He looks at you.* “You've got ten thousand. Somebody's got to hold your wall after me.”`, `Little brother wants me forever. Can't have that. Can give him heirs. Shield ones.`, { affection: 3 }],
          ["villain", `Then the gate needs no wall. Only fear.`, `Then make the gate so feared it doesn't need a wall.`, `*He frowns.* “Fear rots.” *He shakes his head.* “Seen it. Feared generals. Their walls fall from inside.” *He looks at you.* “Need a wall. Real one. Men on it who want to be there.”`, `Brother thinks in dread. I think in mortar. We need both. Mostly mortar.`, { awe: 1, trust: 1 }],
        ],
        [
          `*He stands and picks up his shield.* “Right. A school. Shields first, knocking second, cooking third.” *He looks at you.* “What's it called, little brother? You name things. I just hold them.”`,
          ["noble", `“The Gate Watch.” Plain, like you.`, `“The Gate Watch.” Plain, like you.`, `*He nods once.* “Gate Watch.” *He knocks twice on the gatepost.* “First rule: nobody stands a watch alone.” *He looks at you.* “Second: everyone eats.”`, `The Gate Watch. My name won't be on it. Good. The wall's what matters.`, { trust: 3, affection: 2 }, { setFlag: "tieshan_life_gate_watch" }],
          ["charm", `“The Iron Mountain.” Like you.`, `“The Iron Mountain Watch.” After you.`, `*He scowls, red to the ears.* “Vain.” *Pause.* “...The boys'd like it.” *He sighs.* “Fine. But I'm not making a statue.”`, `My name on a school. Little brother's cruel.`, { affection: 3 }, { setFlag: "tieshan_life_gate_watch" }],
          ["villain", `“The Last Ration.” Let them remember why.`, `Call it “The Last Ration.” Let them remember why walls matter.`, `*He lets the quiet stand; Tie Shan has stood longer.* *Then he nods, slow and heavy.* “Last Ration.” *He looks at the Grey Ford boys.* “They'll know. Every recruit learns the story first.” *Quiet:* “Hard name. Good name.”`, `He named it after the worst day of my life. That's how it'll never happen again.`, { awe: 2, trust: 2 }, { setFlag: "tieshan_life_gate_watch" }],
        ],
      ]
    ),
    talk(
      "tieshan_life09",
      "Five Goats",
      { afterTalk: "tieshan_life08", restHours: 36 },
      "Tie Shan has an answer from Redcinder, and a question for his brother. The goats are now six.",
      [
        [
          `*Tie Shan appears at your study door in a clean robe, beard combed, which has never once happened before. He's holding a jar of pickles and looks like a man walking to his own execution.* “Little brother.” *He clears his throat.* “Need advice. Urgent. Not war.”`,
          ["charm", `You combed your beard. It's serious.`, `You combed your beard, brother. This is serious.`, `*He touches it, alarmed.* “Too much?” *He tries to muss it.* “Granny Pei said comb it. Granny Pei's not here.” *He looks wretched.* “Help.”`, `Little brother noticed the beard. Everyone will notice the beard. Disaster.`, { affection: 3 }],
          ["noble", `Sit. Whatever it is, we'll plan it.`, `Sit down. Whatever it is, we'll plan it like a campaign.`, `*He sits, relieved.* “Campaign. Good.” *He sets the pickles on your desk like a map marker.* “Objective: Redcinder. Problem: me.”`, `Plan it like a war. Brother speaks my language.`, { trust: 3 }],
          ["villain", `Who do I need to frighten?`, `Who do I need to frighten for you, brother?`, `*He almost smiles.* “Nobody.” *Pause.* “Me. Frighten me into it.” *He puts the pickles down.* “I'm scared, little brother. Worse than the Echoes.”`, `He'd scare the sky for me. Need him to scare me instead.`, { awe: 1, affection: 2 }],
        ],
        [
          `*He unfolds a letter, small neat handwriting.* “She wrote back. Every season.” *He knocks once on the wood.* “Last one says: ‘The goats are lonely. Bring a sixth in spring, and stay for the planting.’” *He looks at you.* “Stay. She said stay.”`,
          ["noble", `Then you go, and you stay for the planting.`, `Then go, brother. Bring the sixth goat. Stay for the planting.`, `*He nods slowly, then faster.* “The planting.” *He looks at the gate through your window.* “The Gate Watch can hold a season. Boys are ready.” *A breath.* “I'm ready.”`, `Brother says go. Gate's held. I can go plant something.`, { trust: 3, affection: 2 }],
          ["intimate", `Six goats. That's a proposal, brother.`, `Six goats, elder brother. In Redcinder, that's a proposal.`, `*He goes absolutely white.* “Is it?” *Long silence.* *Then, very quietly:* “...Is it?” *A slow, terrified, enormous smile.* “Good.”`, `Six goats. Proposal. I'm fifty. I'm getting married. Gods.`, { affection: 4 }],
          ["noble", `Your note worked. Spring, like you asked.`, `Your note worked, brother. “Can I come in spring?” She said yes.`, `*He reads the letter again as if the words might have changed.* “She said yes.” *He looks up, dazed.* “To spring. To staying.” *Knock, knock on the desk, very softly.* “Little brother drove the cart.”`, `One line of charcoal. Twenty years. She said yes.`, { trust: 3, affection: 2 }, { req: { flag: "tieshan_life_courting_lu" } }],
          ["noble", `You never sent the note. She wrote anyway?`, `You never sent the note, brother. She wrote anyway?`, `*He rubs his neck.* “Every season. Pickles and a letter.” *He shows you a jar.* “Never wrote back. Should have. She kept writing. Now this.”`, `Never sent it. She waited anyway. Like the carts. Like me.`, { trust: 2, affection: 1 }, { req: { notFlag: "tieshan_life_courting_lu" } }],
          ["charm", `You've been carving goats in secret again.`, `You've been carving goats in secret again, haven't you?`, `*He doesn't deny it.* *He pulls a sixth wooden goat out of his sleeve, bigger, ribbon around its neck.* “Started it a month ago.” *Gruff:* “Didn't know if I'd send it.”`, `Caught again. Little brother reads me better than his Fate Sight does.`, { affection: 3 }],
        ],
        [
          `*He sets the sixth goat on your desk.* “If I go, if it's... that. I need a brother standing next to me. Redcinder custom. Someone to knock twice on the door for me.” *He doesn't look up.* “Will you?”`,
          ["noble", `I'll knock. Twice. Loud.`, `I'll knock twice, elder brother. Loud enough for the whole valley.`, `*He lets out a breath he's held for twenty years.* “Twice.” *He picks up the goat.* “Spring. Bring ginger.” *At the door he stops.* “Little brother. Thanks.”`, `Brother will knock for me. Then I'm not afraid. Much.`, { trust: 3, affection: 3 }],
          ["charm", `Only if I get to make the speech.`, `Only if I get to make the speech at the feast.`, `*He looks horrified.* “No speech.” *You smile. He groans.* “...Short speech. No jokes about goats.” *You promise nothing.*`, `He'll make goat jokes. In front of Redcinder. I'll let him. I'm too happy.`, { affection: 3 }],
          ["intimate", `It'd be the honour of both my lives.`, `It would be the honour of both my lives, brother.`, `*He stares at you.* *Then he gets up, comes around the desk, and pulls you into a crushing, wordless hug that smells of pickles and woodsmoke, and knocks twice on your back, and doesn't let go for a long time.*`, `Both lives. Little brother gave me one of his. I'll guard it.`, { affection: 4, trust: 1 }],
        ],
      ]
    ),
    talk(
      "tieshan_life10",
      "Walls Beyond the Sky",
      { afterTalk: "tieshan_life09", restHours: 48, minChapter: 13 },
      "Tie Shan read his own page beyond the sky and came home to carve a goat. The wall is his wall, and it will be after him.",
      [
        [
          `*In the library beyond the sky, Tie Shan found his book and read exactly one line before closing it.* *Now he sits on the Grand Mountain Gate with his knife and a block of wood.* “‘Died shielding the war-god at the Pass. Smiling.’” *Shave.* “Heaven likes 'smiling.' Wrote it for everybody.”`,
          ["noble", `You smile plenty. Just not dying.`, `You smile plenty, brother. Just never while dying.`, `*He snorts.* “Smile at stew. Smile at goats.” *Shave.* “Not at passes. Passes are cold.”`, `Heaven got the smile right. Got the reason wrong. Little brother got it right.`, { trust: 2, affection: 2 }],
          ["charm", `You barely smile at all.`, `You barely smile at all, elder brother. Heaven's never met you.`, `*He looks at you. Deadpan.* *Then, very slowly, the corner of his mouth goes up.* “There. Happy?”`, `He made me smile to prove Heaven wrong. Worked.`, { affection: 3 }],
          ["noble", `The pen's broken. Nobody dies on a page now.`, `The pen's broken, brother. Nobody dies on a page any more.`, `*He nods slowly.* “Nobody.” *He looks out at the sleeping sect.* “Not even the boy at Ashfall.” *Knock, knock on the gate.* “Good.”`, `No pages. Just walls and people. Little brother broke the right thing.`, { trust: 3, righteous: 1 }, { req: { flag: "ending_pen_broken" } }],
          ["villain", `The Script's mine now. I'll write you old.`, `The Script's mine now, brother. I'll write you old and fat.`, `*He considers it.* “Fat.” *He pats his belly.* “Already on it.” *Pause.* “Old's fine. Old with goats.”`, `Brother ate Heaven. Asked me what I wanted. Old with goats. Easy.`, { awe: 2, affection: 1 }, { req: { flag: "ending_script_devoured" } }],
          ["charm", `I've got the pen. Want “smiling” removed?`, `I've got the pen, brother. Want me to strike out “smiling”?`, `*He thinks about it seriously.* “Leave it.” *Shave.* “Change the pass to a porch. Redcinder. Old.” *He looks at you.* “Smiling's fine there.”`, `He'll fix my ending quietly. Nobody will know. I'll know.`, { affection: 3 }, { req: { flag: "ending_pen_kept" } }],
        ],
        [
          `*He blows shavings off the block; it's turning into a little shield-bearer.* “Boys of the Gate Watch asked what happens to the gate when I'm gone.” *Shave.* “Told them ask the Sect Master. He's got the long view.” *He looks at you.* “What happens, little brother?”`,
          ["noble", `The Watch holds it. Your name on every shift.`, `The Gate Watch holds it. Every shift starts with your name.`, `*He shakes his head.* “No name.” *Pause.* “...Knock twice. That's enough. Every shift, knock twice.” *He looks pleased with that.* “That's me.”`, `Two knocks forever. That's a better grave than a stone.`, { trust: 3, affection: 1 }, { req: { flag: "tieshan_life_gate_watch" } }],
          ["intimate", `I hold it. Like you held it for me.`, `I hold it, brother. The way you held it for me.`, `*He sets the knife down.* “Your wall.” *He knocks once on the nearest wood, as if testing it.* “Your wall's my wall. Said that. Still true.” *Quietly:* “Mine's yours after. Fair trade.”`, `He'll hold my gate. A Sect Master on the dawn watch. Boys will talk.`, { affection: 4 }],
          ["villain", `Nothing touches it. I'll make sure.`, `Nothing will ever touch it. I'll make very sure.`, `*He grunts.* “Not what I asked.” *He picks the knife back up.* “Asked who stands on it. Walls don't hold themselves.” *Shave.* “Pick good ones, little brother.”`, `Brother thinks in power. I think in people. He listens, though.`, { awe: 2, trust: 1 }],
          ["noble", `Redcinder's boys. Half the year, half the wall.`, `The Redcinder boys, brother. Half the year at your table, half on this wall.`, `*He laughs, short and warm.* “Seasons again.” *He nods.* “Planting there, snow here. They'll learn both.” *He looks satisfied.* “That's a good wall.”`, `Split the year, split the wall. Little brother's trick, still working.`, { trust: 3 }, { req: { flag: "tieshan_life_redcinder_split" } }],
          ["intimate", `You stayed for the gate. Now it stays for you.`, `You stayed for the gate, brother, when Redcinder called. Now it stays for you.`, `*He looks down at the stones under his boots.* “Stayed.” *Knock, knock.* “Granny Pei sent pickles every season. Never once said I chose wrong.” *He nods.* “Gate's mine. Then it's the boys'. Good trade.”`, `I chose the wall. The wall chose me back. Little brother made sure.`, { affection: 3, trust: 2 }, { req: { flag: "tieshan_life_stays_gate" } }],
        ],
        [
          `*Dawn. He finishes the carving: a tiny shield-bearer, square and steady, with a second figure beside it, thinner, holding a brush.* *He sets them on the parapet together.* “For the Redcinder kids.” *He knocks twice on the stone.* “Or for you. Haven't decided.”`,
          ["intimate", `Keep them together. Wherever they go.`, `Keep them together, brother. Wherever they end up.`, `*He nods once.* “Together.” *He picks them up and puts them in your hand, closing your fingers around them.* “You keep them. Kids get goats.”`, `Little brother has the shield and the brush. Right place for both.`, { affection: 4, trust: 1 }],
          ["noble", `The children. They should know the story.`, `Give them to the children. They should know the story.`, `*He nods slowly.* “The story.” *He pockets them.* “Gate Watch, dawn, two figures. I'll tell it.” *A rare grin.* “I'll make you thinner. Like you asked.”`, `He wants the kids to know. That's what walls are for. So kids can know stories.`, { trust: 3 }],
          ["charm", `The brush one's too thin. Like I asked.`, `The brush one is too thin. Exactly like I asked.`, `*He snorts.* “You asked.” *He holds it up to the light.* “Thinner than you. Kid'll think you're a reed.” *He knocks twice on your shoulder.* “Good. Reeds bend. Don't break.”`, `He remembered the joke. First quiet watch. Brothers remember.`, { affection: 3 }],
        ],
      ]
    ),
  ],
  // ===================================================================================
  // WAR-QUEEN FENG LING · Domain sovereign, Corrupted Devotee — loud, cheating, courts and lives like a siege
  // All talks `recruited: false`: they play whether she keeps her war tent in the Wastes or pitches it at Cloudpeak.
  // New flags: fengling_life_paperwork_yours / fengling_life_paperwork_hers, fengling_life_queens_allied /
  // fengling_life_queens_feud (Leng Shuang), fengling_life_legions_march / fengling_life_legions_build,
  // fengling_life_father_spurned / fengling_life_father_used (the lord who sired her).
  // ===================================================================================
  fengling: [
    talk(
      "fengling_life01",
      "Who Does the Paperwork",
      { minMilestones: 5, restHours: 24, recruited: false },
      "The division of labour in the War-Queen's household is settled. Nobody is happy with it, which in the Wastes means it's fair.",
      [
        [
          `*Dawn, and the War-Queen is awake, which means everyone within a li is awake. Her tent is pitched wherever she happens to be living this month; this morning a bugler blows reveille directly outside your bed.* “UP, banner-lord!” *She's already in half her armour, eating a cold dumpling.* “We rolled dice for who gets up first. You lost.”`,
          ["charm", `I was asleep. I didn't roll.`, `I was asleep, Ling. I didn't roll anything.`, `*She grins around the dumpling.* “We rolled for you. Loaded dice. Very fair.” *She throws your boots at you.* “In the Wastes we call that delegation.”`, `He's adorable when he's grumpy. We'll roll for him every morning.`, { affection: 3 }],
          ["villain", `Then I'll roll for who sleeps tonight.`, `Then tonight I'll roll for who gets to sleep at all.`, `*She stops chewing.* *Slowly, wolfishly, she smiles.* “Loaded?” *You smile back.* “...Bold. Arrogant. We accept.”`, `He cheats back. Finally. A man who cheats back.`, { affection: 2, awe: 2 }],
          ["noble", `Fine. What's the first order of the day?`, `Fine. What's the first order of the day, my queen?`, `*She looks pleased and suspicious.* “No sulking? Huh.” *She tosses you a dumpling.* “First order: breakfast. Second order: the ledgers. You'll hate the second.”`, `He gets up when he's told. Most men need a bucket of water.`, { trust: 2, affection: 1 }],
        ],
        [
          `*On the map table: a mountain of ledgers. Grain, arrows, pay rolls for twelve legions, widows' pensions. Feng Ling glares at them like a city that won't surrender.* “Captain Bao says we're three months behind. We.” *She pokes the stack.* “Can't read the long words. Never could. Can read a map from a mile off.”`,
          ["noble", `I'll read. You decide. Together.`, `I'll read them aloud. You decide. We do it together.`, `*She looks at you sidelong.* “Together.” *She pulls up a stool and drops onto it.* “Read slow. And if a word's longer than two syllables, explain it with a war.”`, `He doesn't laugh at my letters. He never did. That's why I keep him. One reason.`, { trust: 3 }],
          ["charm", `You do the shouting, I do the paperwork.`, `You do the shouting, I'll do the paperwork. You promised me that once.`, `*She laughs from the belly.* “We did! Fair division of labour!” *She shoves the whole stack across the table.* “Banner-Lord of Ledgers. It suits you.”`, `He remembered our deal. Word for word. He's going to regret it. I'm going to love it.`, { affection: 3 }],
          ["villain", `Burn them. Hire a quartermaster who fears us.`, `Burn half of them and hire a quartermaster who fears us.`, `*She considers this seriously.* “Fear works on quartermasters.” *She picks up a ledger.* “Not the widows' rolls, though. Those we keep.” *She sets it aside, carefully.*`, `He'd burn my books. Not the widows. He knows which pages matter.`, { awe: 2 }],
          ["noble", `I rule these Wastes too now. Hand them over.`, `I'm Banner-Lord of these Wastes too, Ling. Hand them over.`, `*She grins and slides the whole mountain across.* “Thirteenth Banner-Lord. Holder of the Ledgers. Our husband.” *She props her boots on the table.* “Paperwork, then the shouting. We'll do the shouting.”`, `Husband. Ha. Every time I say it, the legions cheer. Even when they're not here.`, { trust: 2, affection: 2 }, { req: { flag: "wed_fengling" } }],
        ],
        [
          `*Midday. The ledgers are half done. She leans on the map table, chin on her fists, watching you write.* “Right. Terms.” *She taps the table.* “Every morning, forever, somebody does this. Who?”`,
          ["noble", `Me. You'd rather fight a hydra.`, `Me. You'd rather fight a hydra than a column of figures.`, `*She grabs your face and kisses you hard over the ledgers.* “Yes. A hydra. Two.” *She stands, triumphant.* “Banner-Lord does the books. Queen does the war. Write that down. You can write.”`, `He took the worst job in the camp without a fight. I'll fight everything else for him.`, { affection: 3, trust: 1 }, { setFlag: "fengling_life_paperwork_yours" }],
          ["villain", `You. I'll teach you every long word.`, `You. I'll teach you every long word myself, one a night.`, `*She stares at you.* “Teach us.” *A beat, and something proud and frightened crosses her face.* “...One a night. In bed. With rewards.” *Her grin comes back.* “We'll learn fast.”`, `He thinks I can learn. The quartermaster quit at eleven names. I'll learn ten a night.`, { trust: 2, affection: 2 }, { setFlag: "fengling_life_paperwork_hers" }],
          ["charm", `Arm-wrestle for it. Every morning.`, `We arm-wrestle for it. Every morning. Loser does the books.`, `*She whoops.* “Done!” *She slams her elbow on the table.* *She cheats. Outrageously. You end up doing the books.* “Every morning,” she says, delighted.`, `Every morning I'll cheat and he'll let me. That's a treaty I'll keep.`, { affection: 3 }, { setFlag: "fengling_life_paperwork_yours" }],
        ],
      ]
    ),
    talk(
      "fengling_life02",
      "War Tribute, Daily",
      { afterTalk: "fengling_life01", restHours: 24, recruited: false },
      "The tribute was collected in full. The tiger pelt has been sent out for cleaning twice this month.",
      [
        [
          `*Evening. A jar of spirit wine on the map table, two cups, and the War-Queen with her elbow already planted.* “Arm-wrestle for who pours.” *She cracks her knuckles.* “Loser pours. Winner collects tribute.” *Her eyes glint.* “We always collect tribute.”`,
          ["charm", `You'll cheat. I'll let you.`, `You'll cheat, and I'll let you, and we both know it.`, `*She laughs from the belly.* “That's not letting, that's losing gracefully.” *She grips your hand.* “We'll take graceful. We'll take anything you hand over.”`, `He lets me win so he can watch me gloat. He likes the gloating. I'll give him plenty.`, { affection: 3 }],
          ["villain", `This time I cheat first.`, `This time, Ling, I cheat first.`, `*She grins like a wolf.* “Try it.” *She does something with her foot under the table. You do something with yours. The table goes over. The wine survives, miraculously.*`, `He cheated back! The table's dead! Best evening in a month!`, { affection: 2, awe: 2 }],
          ["noble", `No cheating. Just us. Fair fight.`, `No cheating tonight. A fair fight, just us.`, `*She raises an eyebrow.* “Fair.” *She considers it like an exotic weapon.* “...Fine. Once. For the novelty.” *She loses, honestly, and is so delighted by it she pours with a flourish.*`, `I lost fair and square. Never done that. Weird. Good weird.`, { trust: 2, affection: 1 }],
        ],
        [
          `*However it went, the wine is poured and the War-Queen is sitting on the map table, boots on your knees.* “Twelve legions saw you on the shield the day we wed. Or swore. Whatever.” *She tugs at the buckle of her pauldron.* “None of them see this part. Help us with the buckle. Our fingers are busy.”`,
          ["intimate", `Busy with what?`, `Busy with what, my queen?`, `*Her fingers are, you discover, busy with your sash.* “Logistics,” she says gravely. *The pauldron hits the carpet with a sound like a dropped shield.*`, `Logistics. He laughed. I win that one.`, { affection: 3 }],
          ["villain", `Collect your tribute, then. I'm waiting.`, `Collect your tribute, then. I'm not doing it for you.`, `*Her eyes narrow, delighted.* “Making us work for it.” *She slides off the table onto your lap.* “Good. Spoils taste better when you take the city yourself.”`, `He makes me storm the walls. I love storming walls.`, { affection: 2, awe: 2 }],
          ["noble", `Slowly. You never let anyone see you slow.`, `Slowly, Ling. You never let anyone see you slow.`, `*She goes still, buckle half undone.* “Slow.” *She looks almost shy, which on her is alarming.* “...Twelve banners, and every one of them wanted us fast.” *She lets you work the buckle. She watches your hands the whole time.*`, `Slow. He wants me slow. Like there's time. There is, now.`, { affection: 3, trust: 1 }],
        ],
        [
          `*The pauldron's on the carpet, the map table's lost a leg, and the War-Queen hauls you down onto the tiger pelt by your collar, laughing from somewhere deep in her chest.* “Tribute,” she announces, “is due. In full. With interest. Objections?”`,
          ["intimate", `None. Collect it.`, `None at all. Collect it all.`, `*She does, with a soldier's thoroughness and none of a soldier's patience, and somewhere outside Captain Bao turns the sentries around to face the other way.*`, `In full. With interest. Our treasury's never been happier.`, { affection: 4 }, { fade: true }],
          ["villain", `One. I'm collecting first.`, `One objection. I'm collecting first.`, `*She barely has time to laugh before you've rolled her onto her back on the pelt.* “Mutiny!” *She doesn't fight it at all.* “We'll hang you in the morning. Carry on.”`, `He mutinied. I'll pardon him. Twice. Tonight.`, { affection: 3, awe: 2 }, { fade: true }],
          ["charm", `Only if you say “please” in the imperial we.`, `Only if you say “please.” In the imperial we.`, `*She groans at the ceiling.* “We…” *She glares.* “We would like. Please.” *She drags you down.* “There. Never again. Get here.”`, `He made the War-Queen say please. Nobody will believe it. Good.`, { affection: 3 }, { fade: true }],
        ],
      ]
    ),
    talk(
      "fengling_life03",
      "The Snow Queen Comes South",
      { afterTalk: "fengling_life02", restHours: 36, recruited: false },
      "Two queens, one border, and the oldest feud in the north. It has a new shape now, with you in the middle of it.",
      [
        [
          `*A white sledge drawn by frost-wolves at the edge of camp, and a woman stepping down from it in silver and ice: Queen Leng Shuang of Frostveil, come south in person for the first time in eleven years.* *Feng Ling sees her and goes completely, dangerously quiet.* “She came.” *Low:* “She brought the good furs. She's trying to impress someone.”`,
          ["charm", `You, obviously. Eleven years of letters.`, `You, obviously. Eleven years of letters, Ling.`, `*She snorts.* “Us? She came for you. Everybody comes for you.” *But she straightens her crown, the one Yan Ming forged.* “...Is it crooked?”`, `Eleven years and she finally came. And I'm fixing my crown like a girl. Disgusting.`, { affection: 2 }],
          ["noble", `Go and greet her. Queen to queen.`, `Go and greet her, Ling. Queen to queen, before the whole camp.`, `*She takes a breath like before a charge.* “Queen to queen.” *She strides out alone, and the two of them stand nose to nose in the snow-melt for the length of a banner drill.* *Then Leng Shuang says something. Feng Ling roars with laughter.*`, `He sent me out alone. He knew it had to be me. He always knows.`, { trust: 3 }],
          ["villain", `Make her wait. She's on your ground.`, `Make her wait. She's standing on your ground now.`, `*A slow, pleased grin.* “Our ground.” *She sits back down and pours wine.* “One cup. Then we go.” *She takes a very long time over the cup.*`, `He knows how to make a queen sweat. Wonderful man.`, { awe: 2, affection: 1 }],
          ["noble", `Your truce brought her. Meet her halfway.`, `Your letter offered a truce. She's answered in person. Meet her halfway.`, `*Feng Ling looks at the white sledge and cracks every knuckle she has, one at a time.* “Halfway.” *She walks out exactly halfway, measured in paces, and stops. Leng Shuang does the same. Twelve legions hold their breath.*`, `Eleven years of insults, one letter of truce. She came. Gods.`, { trust: 3, affection: 1 }, { req: { flag: "fengling_letter_truce" } }],
        ],
        [
          `*Over dinner the two queens trade insults so precise they might be poetry. Then Leng Shuang turns to you with a cool, frank interest that makes Feng Ling put down her cup very slowly.* “So this is the man,” the Snow Queen says. “I expected someone taller.”`,
          ["charm", `Most people do. Feng Ling did.`, `Most people do. Feng Ling certainly did.`, `*Feng Ling bangs the table.* “We did not!” *Leng Shuang smiles thinly.* “She wrote me that you were 'exactly the right height to headbutt.'” *Feng Ling goes scarlet.*`, `She read him my letters! I'll declare war. After dessert.`, { affection: 3 }],
          ["noble", `Tall enough to stand between two queens.`, `Tall enough to stand between two queens, Majesty.`, `*Leng Shuang inclines her head a fraction.* “Diplomatic.” *Feng Ling relaxes, very slightly, and refills your cup without being asked.*`, `He put himself between us. Not beside her. Between. I noticed.`, { trust: 2, affection: 1 }],
          ["villain", `Tall enough for both of you.`, `Tall enough for both of you, if it came to that.`, `*The silence is total.* *Leng Shuang's eyes widen by a hair.* *Feng Ling's hand goes to her sabre, then, to everyone's astonishment, she bursts out laughing.* “Gods. He means it. Look at him.”`, `He said it to her face. To my face. He'll pay tonight. I'll enjoy collecting.`, { awe: 2, jealousy: 2 }],
          ["intimate", `Leng Shuang knows me well enough already.`, `Your Majesty and I are already well acquainted, Ling.`, `*Feng Ling holds perfectly still.* *Leng Shuang, cool as a glacier, sips her wine.* “Quite well.” *She drums her fingers like a march.* *Then Feng Ling throws back her head and laughs.* “Of course. OF COURSE. He collects queens. We should've known.”`, `Both of us. Same man. The feud's ruined. Or it's just getting good.`, { affection: 1, awe: 2, jealousy: 2 }, { req: { flag: "bond_lengshuang_complete" } }],
        ],
        [
          `*Midnight. Leng Shuang has gone to her guest tent. Feng Ling paces the carpet, the eleven years of letters spread across the map table in two neat piles.* “She wants a border treaty. And a joint campaign against the Tribunal holdouts.” *She stops.* “Or a duel at dawn. She said she'd accept either.” *She looks at you.* “Which do we give her?”`,
          ["noble", `The treaty. Two queens, one front.`, `The treaty. Two queens, one front against Heaven.`, `*She looks at the letters for a war drum’s count of twelve.* “Eleven years.” *She picks up the latest one, Leng Shuang's careful hand.* “...She signs them 'your rival.' Always did. I thought it was an insult.” *She sits.* “Treaty. Get me a brush.”`, `Rivals with a treaty. Sisters, nearly. Don't say it out loud.`, { trust: 3, affection: 2, righteous: 1 }, { setFlag: "fengling_life_queens_allied" }],
          ["villain", `The duel. Then the treaty. In that order.`, `The duel at dawn first. Then the treaty, signed by the winner's terms.`, `*Her grin is all teeth.* “Both. In order.” *She grabs her sabre.* *At dawn the two queens fight for an hour in the snow-melt, and at the end both are bleeding and laughing, and the treaty is signed on a shield.*`, `We bled first, then signed. That's the only treaty the north has ever trusted.`, { awe: 3, affection: 2 }, { setFlag: "fengling_life_queens_allied" }],
          ["charm", `Neither. Keep writing. It's working.`, `Neither. Keep the feud. Keep writing. Clearly it's working.`, `*She bursts out laughing.* “Keep it!” *She sweeps the letters into a box.* “Eleven years, and you want twelve.” *She grins.* “Fine. We'll send her home with a terrible insult and the best furs we own.”`, `The feud's ours. Nobody else gets one this good.`, { affection: 3 }, { setFlag: "fengling_life_queens_feud" }],
        ],
      ]
    ),
    talk(
      "fengling_life04",
      "Twelve Legions, Nothing to Conquer",
      { afterTalk: "fengling_life03", restHours: 48, recruited: false },
      "Twelve legions have their orders. The War-Queen has decided what kind of power she wants to be when nobody's left to fight.",
      [
        [
          `*She's lying on the tiger pelt staring at the tent roof, which is how you know something is very wrong.* “Twelve legions. Twelve thousand soldiers. All bored.” *She rolls over.* “Two brawls yesterday. A duel over a goat. The goat won.” *She looks at you, tragic.* “We need a war, banner-lord. Find us a war.”`,
          ["villain", `The Righteous Alliance still has holdouts.`, `The Righteous Alliance still has holdouts who call me a demon.`, `*She sits up so fast she nearly headbutts you.* “Holdouts.” *Her eyes light.* “Sanctimonious sword sects with nice walls.” *She grins.* “Oh, we'd enjoy that.”`, `He hands me a war like other men hand over flowers.`, { awe: 2, corruption: 1 }],
          ["noble", `What if they built something instead?`, `What if they built something instead of breaking something?`, `*She stares at you.* “Built.” *She says it like a foreign word.* “Soldiers don't build. Soldiers…” *She stops.* “...Roads. Grey Ford never had a road. That's why the rations never came.”`, `Build. He wants my legions to build. Every lord I ever served wanted something broken.`, { trust: 2 }],
          ["charm", `The goat should be promoted.`, `The goat won a duel. The goat should be promoted.`, `*She laughs until she rolls off the pelt.* “Captain Goat!” *She wipes her eyes.* “...Gods. Fine. But the rest still need something to do.”`, `He makes me laugh when I'm sulking. Then he solves the problem. Infuriating.`, { affection: 3 }],
        ],
        [
          `*She unrolls the great map across the floor and stands over it, boots on the Nine Provinces.* “Twelve legions could take the Bamboo Sanctuary in a season. Or the Jade Metropolis's harbour.” *She looks at you sideways.* “Or dig canals. Or build walls. We could do either. That's what scares us.”`,
          ["noble", `Walls and roads. The Wastes' name, built.`, `Walls and roads, Ling. The Ashen Wastes' name written in stone everywhere.`, `*She chews it over.* “Our name in stone.” *She traces a line from the Wastes to Grey Ford.* “A road every ration cart could use.” *Quietly:* “My mother died on the salt road, walking behind a caravan that bought her. Nobody ever paved that one.”`, `A road for the camp-followers. For girls like I was. He saw it before I did.`, { trust: 3, righteous: 1 }],
          ["villain", `Conquest. Fear builds roads faster.`, `Conquest, then. Fear builds roads faster than goodwill.`, `*She grins, slow and savage.* “Fear builds roads.” *She stamps on the Alliance holdouts' forts.* “Conquered forts pave their own roads. Ask any warlord.” *She looks at you, approving.* “You'd have made a fine warlord.”`, `He's harder than me sometimes. I love when he lets it show.`, { awe: 3, corruption: 2, demon: 1 }],
          ["intimate", `What do you want? Not the legions. You.`, `What do you want, Ling? Not the legions. You.`, `*She stops, one boot on the map.* “Us?” *She chews on it the way she chews on a siege map.* “...To never be a camp-follower's daughter again. To be a queen nobody can ever buy.” *She looks at you.* “Is that a war or a road?”`, `He asked me. Not the queen. Me. I didn't have an answer ready.`, { affection: 3, trust: 1 }],
          ["noble", `The freedmen you made. Let them lead the work.`, `The slaves you freed at court. Let them lead the work crews, paid.`, `*Her eyes soften.* “The freedmen.” *She nods slowly.* “They'd build like madmen. For pay. With their own names on the stones.” *She grins.* “We'd like that.”`, `My freedmen building my roads. That's a better banner than the crown.`, { trust: 3, righteous: 1 }, { req: { flag: "fengling_freedmen" } }],
        ],
        [
          `*She drops into her camp chair, looking at the map.* “Decide with us, banner-lord. March, or build?”`,
          ["villain", `March. Take the holdouts. Make them kneel.`, `March. Take the holdouts, and make them kneel to the thirteenth banner.`, `*She stands, slaps the map, and bellows for her captains.* “WE MARCH.” *Twelve thousand bored soldiers cheer loud enough to shake the tent.* *She turns back to you, glowing.* “Corrupted. Ha. We were always this.”`, `War again. With him. It feels like coming home.`, { awe: 3, affection: 2, corruption: 3, demon: 1 }, { setFlag: "fengling_life_legions_march" }],
          ["noble", `Build. Roads first. Grey Ford first.`, `Build. Roads first, and the Grey Ford road before any other.`, `*She looks at you like a banner she has not decided to capture, then laughs, short and amazed.* “Grey Ford.” *She bellows for her captains.* “PICKS AND SHOVELS!” *The groans are enormous.* *She's grinning.* “They'll love it in a month.”`, `My legions, building. My mother would never believe it. I barely do.`, { trust: 3, affection: 2, righteous: 2 }, { setFlag: "fengling_life_legions_build" }],
          ["charm", `Half and half. Let the goat decide.`, `Split them. Six march, six build. The goat breaks the tie.`, `*She laughs so hard she has to sit on the floor.* *They genuinely bring the goat. It eats the marching orders.* “Build it is,” she says, wiping her eyes. “The goat has spoken.”`, `Our policy is set by a goat. I've never been happier.`, { affection: 3 }, { setFlag: "fengling_life_legions_build" }],
        ],
      ]
    ),
    talk(
      "fengling_life05",
      "The Camp-Follower's Daughter",
      { afterTalk: "fengling_life04", restHours: 48, recruited: false },
      "A lord from the old Imperial Court came to claim a daughter. He found a queen, and he found you standing behind her.",
      [
        [
          `*A palanquin in old imperial yellow at the edge of camp, and an elderly lord in silk stepping out of it, looking at the War-Queen with damp, sentimental eyes.* “My daughter,” he says, opening his arms. *Feng Ling doesn't move.* “My mother cooked for his regiment for one summer.” *Flat as a blade.* “He left before I was born. Thirty-five years.”`,
          ["noble", `Hear him. You can always throw him out after.`, `Hear what he wants. You can always throw him out after.`, `*Her jaw works.* “After.” *She sits back on her camp throne.* “Fine. He gets one cup of wine. Not the good wine.”`, `He wants me to listen first. Like with Dugu. Like always. Fine.`, { trust: 2 }],
          ["villain", `Have him searched. Then ask what he wants.`, `Have him searched. Men who come home after thirty-five years want something.`, `*A slow, cold smile.* “Searched.” *Her soldiers search him thoroughly and without dignity.* *They find a marriage contract with a blank space for her name.* *Feng Ling reads it and laughs, horribly.*`, `He saw the knife in the sleeve before I did. Of course he did.`, { awe: 2, corruption: 1 }],
          ["intimate", `I'm right here. Whatever you need.`, `I'm right beside you, Ling. Whatever you need.`, `*She doesn't look at you. She just reaches back without looking, and her hand finds yours, and grips it hard enough to hurt.*`, `Thirty-five years. And now I've got someone at my back. He can't touch me.`, { affection: 3, trust: 1 }],
        ],
        [
          `*The lord sips his wine.* “The old court is restoring itself. I can make you legitimate. Lady Feng of the Imperial House. A proper match. Your legions would be...” *He coughs.* “...a dowry.” *Feng Ling's knuckles go white on her cup.*`,
          ["villain", `She's spoken for. Her dowry would eat your court.`, `She's spoken for, my lord. And her “dowry” would eat your court alive.`, `*The lord pales.* *Feng Ling laughs from the belly, the first real sound she's made all afternoon.* “Eat it alive,” she repeats, delighted. “Twelve legions, one bite.”`, `He bares his teeth for me. In front of my father. Best gift I've had in years.`, { awe: 2, affection: 2 }],
          ["noble", `She doesn't need anyone's name. She made her own.`, `She doesn't need your name, my lord. She made her own at seventeen.`, `*Feng Ling doesn’t move.* *Then she stands, and for once her voice is quiet.* “Twelve banners by twenty-five. Not one of them was yours.” *She sets her cup down.* “Thank you for the wine. Not the good wine.”`, `He said it for me before I could. I'd have shouted. He made it land.`, { trust: 3, affection: 2 }],
          ["charm", `Ask him which regiment. He's forgotten.`, `Ask him which regiment it was. I suspect he's forgotten.`, `*Feng Ling turns to the lord.* “Which regiment?” *He opens his mouth. Closes it.* *She laughs, cold.* “The Ninth. Mother cooked for the Ninth. Millet with river fish.” *She looks at you.* “He didn't know.”`, `He didn't know. Of course he didn't. The Sovereign showed me in one question.`, { affection: 2, trust: 1 }],
        ],
        [
          `*Evening. The palanquin hasn't left yet; the lord is waiting for an answer. Feng Ling sits on the tiger pelt with her mother's cooking ladle, the one Auntie Rong hid for her the morning the salt caravan came, turning it in her hands.* “What do we do with him, banner-lord? Tell us before we decide something we can't take back.”`,
          ["noble", `Send him home. No name, no dowry, no hate.`, `Send him home with nothing. No name, no dowry, no hate. He isn't worth it.`, `*She turns the ladle.* “Not worth hate.” *She nods slowly.* “That's worse than hating him, isn't it.” *She calls Captain Bao.* “Escort him home. Feed him millet with river fish on the way.”`, `Millet with river fish. Mother's recipe. He'll taste it all the way home and not understand.`, { trust: 3, affection: 1 }, { setFlag: "fengling_life_father_spurned" }],
          ["villain", `Take his court. Let him be your vassal.`, `Use him. Take his restored court as a vassal of the thirteenth banner.`, `*Her eyes glitter.* “His court. Under our banner.” *She laughs, low.* “The camp-follower's daughter, holding the purse strings of the house that left her.” *She stands.* “Bring him back in. We have terms.”`, `He turns my oldest wound into a weapon. And hands me the hilt. Gods, I love him.`, { awe: 3, corruption: 2, demon: 1 }, { setFlag: "fengling_life_father_used" }],
          ["intimate", `Tell me about your mother instead.`, `Forget him tonight. Tell me about your mother instead.`, `*She looks up, startled.* *Then she talks: a big laughing woman who could carry two soldiers' kit and sing marching songs off-key, who was sold to a salt caravan and died on its road when Feng Ling was ten.* *At the end she says,* “Send him home. Mother wouldn't want him at our fire.”`, `Twenty-five years since anyone said her name at my fire. He made me say it.`, { affection: 4 }, { setFlag: "fengling_life_father_spurned" }],
        ],
      ]
    ),
    talk(
      "fengling_life06",
      "Your Name on Every Banner",
      { afterTalk: "fengling_life05", restHours: 36, recruited: false, minChapter: 10 },
      "Feng Ling learned that Heaven erased your name once. Now it's being sewn onto every banner in the Ashen Wastes, badly.",
      [
        [
          `*She comes back from the Starfall Court white with fury and stalks into the tent without a word. She throws her sabre on the map table. She throws her crown after it.* “They erased you.” *Imperial we, at full volume:* “WE ARE GOING TO WAR WITH THE SKY.”`,
          ["noble", `We already are. Sit down.`, `We already are, Ling. Sit down before you break the table again.`, `*She doesn't sit.* “Already.” *She paces.* “Ten thousand years they let you be nobody. Your sect burned, your name gone, and nobody remembered.” *She stops.* “We'd have remembered.”`, `Ten thousand years and not one ledger with his name in it. I'd have written it. Wrong, but I'd have written it.`, { trust: 2, affection: 1 }],
          ["intimate", `I'm remembered now. By you.`, `I'm remembered now, Ling. By you, loudly.`, `*She stops pacing and stares at you.* *Then she crosses the tent in three strides and grabs your face in both hands.* “Loudly,” she says. “Every day. Until the sky's deaf from it.”`, `I'll shout his name until Heaven bleeds from the ears.`, { affection: 4 }],
          ["villain", `Then help me make Heaven forget its own.`, `Then help me return the favour. Make Heaven forget its own name.`, `*Her eyes catch fire.* “Erase Heaven.” *She picks up her sabre again.* “Yes. Yes. Twelve legions and a grudge. Where do we start?”`, `He wants the sky erased. I'll bring the rag.`, { awe: 3, corruption: 2 }],
        ],
        [
          `*Later. She sits on the tiger pelt, sulking magnificently, needle in hand, stabbing at a strip of red cloth.* “Sewing your name. Real one. Old one.” *Stab.* “On the thirteenth banner. Then all twelve.” *Stab. Swear.* “We can't sew.”`,
          ["charm", `I noticed. That character's upside down.`, `I noticed. That character is upside down, my queen.`, `*She looks at it.* “...It's a war-style.” *She does not turn it right way up.* “Heaven reads upside down. Everybody knows.”`, `It's upside down. It's staying. Like everything we love in the Wastes.`, { affection: 3 }],
          ["noble", `Let me help. It's my name.`, `Let me help. It's my name, after all.`, `*She hands you the needle without a word and watches you sew, her chin on your shoulder.* “Your hands are steadier.” *Quietly:* “Ten thousand years and your hands are still steady. How?”`, `He sews his own lost name and doesn't shake. I'd shake. I am shaking.`, { trust: 2, affection: 2 }],
          ["villain", `Put it under yours. Smaller.`, `Put mine under yours. Smaller. Heaven should see your name first.`, `*She stops sewing.* “Under ours.” *She stares at you.* “...You'd stand under our banner? In front of the sky?” *A slow, ferocious grin.* “Then it'll be the biggest name. Biggest stitches.”`, `He'd put himself second. On purpose. I'll make sure it's the boldest second anyone ever saw.`, { awe: 2, affection: 2 }],
          ["noble", `You can write it yourself now. Mostly.`, `You know these characters now, Ling. You can write it yourself. Mostly.`, `*She looks at the needle, then at the cloth, and sounds out the characters under her breath, one by one, the way you taught her at night.* “...I can.” *Her voice is strange.* “We can read your name. We learned it in bed.” *She keeps sewing, slower, sure.*`, `He taught me letters so I could sew his name myself. Every stitch, mine.`, { trust: 3, affection: 2 }, { req: { flag: "fengling_life_paperwork_hers" } }],
          ["charm", `I'll enter it in the ledgers. I do those.`, `I'll enter the expense in the ledgers. Thirteen banners of red thread. I do those, remember.`, `*She laughs, needle in her teeth.* “Banner-Lord of Ledgers!” *She spits the needle out.* “Put it under 'war.' It IS war.”`, `He does the books so I can sew. That's the two of us on one bolt of cloth.`, { affection: 3 }, { req: { flag: "fengling_life_paperwork_yours" } }],
        ],
        [
          `*The thirteenth banner hangs crooked with a new strip sewn into it: your old name, the one the Script spilled ink on, in enormous, uneven red characters.* *She stands back to look at it, arms crossed.* “Terrible.” *She sounds satisfied.* “Every legion gets one. Tell us we're doing this right.”`,
          ["noble", `It's perfect. Crooked like the banner.`, `It's perfect. Crooked, like the banner. Like us.`, `*She grins.* “Like us.” *She bellows outside:* “TWELVE MORE! Every captain sews his own! Badly!”`, `Thirteen crooked banners with his name on. Let Heaven try to erase that.`, { trust: 2, affection: 3 }],
          ["villain", `Hang one at the Tribunal's ruins too.`, `Hang one over the Tribunal's ruins, where the Patriarch can see it.`, `*Her laugh is pure joy.* “Over the ruins!” *She claps you on the back hard enough to bruise.* “We'll send Captain Bao tonight. With a ladder.”`, `His name over the throne of the man who burned him. That's how the Wastes say I love you.`, { awe: 3, corruption: 1, demon: 1 }],
          ["intimate", `Thank you, Ling. Truly.`, `Thank you, Ling. Truly. I didn’t know anyone would.`, `*She looks away fast, blinking.* “Don't.” *Her voice is rough.* “Don't thank us. We're yours. It's our job to remember.” *She grabs your hand.* “Say it again tomorrow. We'll be ready.”`, `He thanked me with his whole face. I can't. I'll punch something. Later.`, { affection: 4, trust: 1 }],
        ],
      ]
    ),
    talk(
      "fengling_life07",
      "Who Gets the Pole",
      { afterTalk: "fengling_life06", restHours: 48, recruited: false },
      "Feng Ling picked a fight in the imperial we and lost it in the first person. The making up took most of the night.",
      [
        [
          `*At a sect feast you toast Dugu Xue's school, and the whole hall cheers. Feng Ling doesn't.* *Afterwards she's waiting in the tent with her arms folded and the imperial we fully deployed.* “We noticed,” she says, “that you toasted the sword-maniac. We noticed you did not toast our roads. Or our war. Or us.”`,
          ["noble", `I toasted you yesterday. And last week.`, `I toasted you yesterday, Ling. And last week. Twice.`, `*She glares.* “We remember.” *Pause.* “That was yesterday. Today was hers.” *She knows how it sounds. She hates it.* “...We're aware we're being unreasonable. We're doing it anyway.”`, `Jealous of Dugu Xue. Again. Eleven years with Leng Shuang didn't cure me of anything.`, { trust: 2 }],
          ["charm", `You're jealous. It's adorable.`, `You're jealous, my queen. It's adorable.`, `*Her eyes go wide with outrage.* “ADORABLE?” *She grabs a cushion and hurls it.* “We have conquered twelve banners! We are not ADORABLE!”`, `He called me adorable. I'll kill him. In a minute. After I stop blushing.`, { affection: 2 }],
          ["villain", `Maybe her school deserved it more.`, `Maybe her school deserved the toast more than your roads.`, `*The tent goes very quiet.* “More.” *Her hand drifts to her sabre.* “Say that again, banner-lord. Slowly. We want to be sure we heard.”`, `He's poking the bear. He knows it. He WANTS it. Fine. Here's the bear.`, { awe: 2, affection: -1, jealousy: 2 }],
        ],
        [
          `*It turns into a proper row: shouting, a thrown wine cup, an overturned map table. Captain Bao evacuates the guard post. At the height of it Feng Ling seizes the crooked thirteenth banner off its pole.* “Our banner! Our name on it! YOUR name on it!” *Her voice cracks on the last word.* “And you toast HER.”`,
          ["intimate", `Ling. Stop. Look at me.`, `Ling. Stop shouting. Look at me.`, `*She stops. Breathing hard, banner crushed in her fists.* *She looks.* *Her face crumples and then sets like iron.* “...We're scared,” she says, very quietly. “That one day you'll toast someone else and forget us.”`, `I said it. The real thing. The thing under the shouting.`, { affection: 3, trust: 2 }],
          ["villain", `Put the banner down. You'll tear it.`, `Put the banner down, Ling. You'll tear my name.`, `*She freezes.* *She looks at the banner in her fists, your name crushed in red thread.* *Very slowly, she lets go and smooths it flat on the carpet, hands shaking.* “...We wouldn't. Never.”`, `I nearly tore his name. Over a toast. What's wrong with me.`, { awe: 2, trust: 1 }],
          ["noble", `You're the one I come home to. Every night.`, `Dugu has a school. You have me, every night, in this tent.`, `*She stops.* “Every night.” *She looks at the overturned table, the spilled wine.* “...We've ruined the tent.” *A weak laugh.* “We do that when we're scared.”`, `Every night. He comes home to me. I know that. I needed to hear it shouted back.`, { trust: 3, affection: 1 }],
          ["charm", `Dugu sent you a third of her banner pole.`, `Dugu sent you a third of her pole. She's taunting you because she likes you.`, `*Feng Ling stops mid-shout.* “She likes us.” *She looks at the splintered pole-third hanging over her bed.* “...She does, doesn't she.” *She sits down hard.* “Gods. We're jealous of a woman who's courting us. That's stupid.”`, `Dugu Xue's been flirting with me for a year with firewood. And I missed it.`, { affection: 3, jealousy: -2 }, { req: { flag: "duguxue_life_banner_thirds" } }],
          ["noble", `She spliced your pole back together. Remember?`, `Dugu spliced your banner pole whole and signed it “sister.” Remember?`, `*Feng Ling stops.* *She looks over at the spliced pole by the tent door, the two signatures, Dugu's ugly one and hers.* “...Sister.” *She sits down hard.* “We're jealous of our sister. Stupid. We're stupid.”`, `She signed it sister. I signed it too. And I'm shouting about a toast.`, { trust: 3, jealousy: -2 }, { req: { flag: "duguxue_life_banner_spliced" } }],
        ],
        [
          `*The wreckage of the tent. Feng Ling sits on the floor among broken cups with the banner across her knees, her crown askew, looking more tired than you've ever seen her.* “We're sorry.” *First person, quietly:* “I'm sorry. Make it up to me, banner-lord. Make it up to me properly.”`,
          ["intimate", `I'll toast you every night. Here, alone.`, `I'll toast you every night, Ling. Here. Just us.`, `*She laughs, wet.* “Alone. Toasts.” *She pulls you down onto the floor among the wreckage.* “Start now. No cup. Use your mouth.”`, `Every night. Just us. That's the only feast I ever wanted.`, { affection: 4, trust: 1 }, { fade: true }],
          ["villain", `You started the fight. You make it up to me.`, `You started this war, my queen. You make it up to me.`, `*Her grin comes back, slow and wolfish.* “Do we.” *She tosses the crown into the wreckage.* “Fine. Terms of surrender.” *She grabs your collar.* “Unconditional. Ours.”`, `I surrender. It's the only war I like losing.`, { affection: 3, awe: 1 }, { fade: true }],
          ["noble", `First we fix the tent. Then we talk.`, `First we fix the tent together. Then we talk, properly.`, `*She blinks, then laughs.* “Fix the tent.” *She gets up and rights the map table, and you pick up the cups, and by the time it's done she's leaning against you, quiet.* “Thank you for not leaving. When I shout.”`, `Twelve banners follow me into a war. He's the first who stays for the sweeping up.`, { trust: 3, affection: 2 }],
        ],
      ]
    ),
    talk(
      "fengling_life08",
      "The Matriarch's Favourite",
      { afterTalk: "fengling_life07", restHours: 48, recruited: false, minChapter: 11 },
      "The oldest rebel in the world offered Feng Ling a command. She came back from the Echo war with an answer, and with shaking hands that only you were allowed to see.",
      [
        [
          `*After the Echo tide, Feng Ling rides back from the Crimson Eclipse's rim covered in ash and grinning like a girl.* “The Matriarch!” *She swings down from her horse.* “Chi Yue watched us hold the left flank and said 'that one has manners.' MANNERS.” *She pounds her own chest.* “Thirty-five years, and not one soul has accused us of manners.”`,
          ["charm", `You don't. She was being kind.`, `You don't have manners, Ling. She was being kind.`, `*She shoves you.* “She's never been kind in thirty thousand years! It was a compliment!” *She shoves you again.* “Manners. We'll have it embroidered.”`, `The oldest monster alive likes me. And he's teasing me about it. Perfect day.`, { affection: 3 }],
          ["noble", `You held the flank. You earned it.`, `You held the left flank against Heaven's heroes. You earned every word.`, `*She glows.* “We held it.” *Quietly:* “Duan Lie's Echo came at us. The war-god. I'd been scheduled to kneel to him.” *A savage grin.* “He knelt instead. In the mud.”`, `The war-god knelt to me. Heaven's schedule is in the mud with him.`, { trust: 2, affection: 2 }],
          ["villain", `She wants something from you.`, `Chi Yue never compliments without wanting something.`, `*She stops grinning, then starts again, slower.* “She does.” *She pulls a scarlet seal from her belt.* “Command of her exiles. Ten thousand of them. On top of ours.”`, `He sees the hook. He always sees the hook. That's why I bring him the fish.`, { awe: 2 }],
          ["noble", `And Leng Shuang's riders held the right.`, `And Leng Shuang's frost riders held the right flank, by treaty.`, `*She grins, almost shy.* “They did.” *She rubs the back of her neck.* “She rode up after and said 'adequate.' Adequate! From her that's a love poem.” *Pause.* “We said 'adequate' back. She knew.”`, `Two queens, one front. Eleven years of insults for one 'adequate.' Worth it.`, { trust: 3, affection: 1 }, { req: { flag: "fengling_life_queens_allied" } }],
          ["charm", `Did Leng Shuang send an insult mid-battle?`, `Let me guess. Leng Shuang sent an insult by courier in the middle of the battle.`, `*She howls.* “By FROST-WOLF!” *She pulls a crumpled note from her armour.* “‘Your left flank is crooked, like your banner.’” *She hugs it to her chest.* “Best letter yet. We'll answer it tonight.”`, `The feud survived the end of the world. Of course it did. It's ours.`, { affection: 3 }, { req: { flag: "fengling_life_queens_feud" } }],
        ],
        [
          `*She sets the scarlet seal on the map table between you.* “Ten thousand exiles from the Eclipse. Demons, rebels, things Heaven threw out.” *She looks at it hungrily.* “Twenty-two thousand under one queen. Under your banner.” *Her eyes come up to yours.* “Do we take it?”`,
          ["villain", `Take it. Every outcast in the world, ours.`, `Take it. Every outcast Heaven ever threw away, under our banner.`, `*She seizes the seal and kisses it.* “Ours.” *She laughs, wild.* “The camp-follower's daughter, queen of every reject in the sky.” *She looks at you.* “Corrupted, they'll say.”`, `Twenty-two thousand. All Heaven's rejects. All mine. All his.`, { awe: 3, corruption: 3, demon: 1 }],
          ["noble", `Take it, if they choose you. Ask them.`, `Take it only if the exiles choose you. Ask them first.`, `*She hesitates, then nods.* “Ask.” *She thinks of Ling Xiao's legions and the scorched banner.* “Like the marshal did. They'll come, if we ask right.”`, `Ask. He always says ask. They always come.`, { trust: 3, righteous: 1 }],
          ["intimate", `Only if you still come home at night.`, `Take it. Just keep coming home at night, Ling.`, `*She grins.* “Home.” *She tucks the seal into her armour.* “Twenty-two thousand soldiers and one tent.” *She looks at you.* “Guess which one we'd die for.”`, `He wants me home more than he wants an army. I can't stop smiling.`, { affection: 3 }],
          ["noble", `The roads first. They'll need work.`, `Put the exiles on the roads first. Pay them. Let them build a place to belong.`, `*She stares at you, then bursts out laughing.* “Demons with shovels!” *She slaps the seal on the table.* “Chi Yue will be appalled. Or delighted. With her it's the same face.”`, `Rebels of the sky, building the Grey Ford road. History will think we're mad. We are.`, { trust: 3, affection: 1 }, { req: { flag: "fengling_life_legions_build" } }],
        ],
        [
          `*Evening, after the cheering stops. She's sitting on the edge of the tiger pelt, trying to unbuckle her ash-black armour and failing, because her hands won't stop shaking now that the fighting's over.* “Stupid straps.” *She laughs, too high.* “Held a flank against Heaven all day. Can't hold a buckle.”`,
          ["intimate", `Let me. Sit still.`, `Let me do it. Sit still, Ling.`, `*She sits still, which she never does.* *You work the straps one by one, and when the last plate comes off she leans forward until her forehead rests on your shoulder and stays there, breathing.* “Don't tell Bao,” she mumbles. “Queens don't shake.”`, `He took my armour off like it was made of glass. I let him. I'd let him do anything.`, { affection: 4, trust: 1 }],
          ["noble", `Shaking after is normal. Even for queens.`, `Shaking after a battle is normal, Ling. Even for queens. Especially for the good ones.`, `*She looks at her hands.* “Normal.” *A long breath.* “My mother used to say that to the soldiers. After.” *She lets you take her hands and hold them still.* “...She'd have liked you.”`, `He said the thing my mother said. He couldn't have known. He knew anyway.`, { trust: 3, affection: 1 }],
          ["charm", `You've got ash on your nose.`, `You've got ash on your nose, Ling.`, `*She crosses her eyes trying to see it.* “Where?” *You kiss it off. She laughs, really laughs, and her hands stop shaking long enough for her to throw her pauldron across the tent.* “There. Fixed. Now get the rest, banner-lord.”`, `He kissed the ash off. Like it mattered. Everything about me matters to him.`, { affection: 3, trust: 1 }],
        ],
      ]
    ),
    talk(
      "fengling_life09",
      "A Fourteenth Banner",
      { afterTalk: "fengling_life08", restHours: 36, recruited: false },
      "Feng Ling has sewn a fourteenth banner. It isn't for conquest. It's for what she wants to leave behind.",
      [
        [
          `*She's sewing again, swearing again, stabbing herself again. The cloth is plain grey, not red, and the character she's struggling with is one you've never seen her write.* “School,” she mutters. “Damn long word.” *She looks up.* “A fourteenth banner. For a school. Don't laugh.”`,
          ["noble", `I'm not laughing. Tell me about it.`, `I'm not laughing. Tell me what kind of school.`, `*She sets the needle down.* “War college. For camp girls. Cooks' daughters, washerwomen's girls.” *She doesn't look at you.* “Teach them maps and banners and long words. So they don't need a warlord father.”`, `He didn't laugh. He asked. I told him the thing I've wanted since I was ten.`, { trust: 3, affection: 1 }],
          ["charm", `You spelled it wrong. Twice.`, `You've spelled it wrong. Twice. It's a school.`, `*She throws the needle at you.* “That's why we need one!” *Then she laughs.* “Fix it, banner-lord. Then help us with 'tactics.' That one's worse.”`, `He corrected my spelling and I didn't hit him. Love's made me soft.`, { affection: 3 }],
          ["villain", `A school for officers loyal only to you.`, `A school that raises officers loyal only to you. Clever.`, `*She shrugs.* “That too.” *She smirks.* “Every girl who learns her letters from us, marches for us.” *She looks at you.* “But mostly so they can read the long words.”`, `He sees the power. I see the girls. Both are true.`, { awe: 2 }],
        ],
        [
          `*She spreads out a rough plan: tents, a mess hall, a map room, and a long, empty shelf.* “The widows' ledger goes on that shelf. Every name. They learn who died so they can stop it happening.” *She looks at you.* “And their first lesson... what's their first lesson?”`,
          ["noble", `Read the ledger aloud. Like you let me.`, `Read the widows' ledger aloud. Like you let me, the first night.`, `*She is quiet, which for Feng Ling is like a war drum stopping.* “Like we let you.” *She touches the ledger's spine.* “...Yes. Every name. Out loud. Then they'll know what a banner costs.”`, `The first thing he did in my camp. Now it's the first thing every girl learns.`, { trust: 3, affection: 2 }],
          ["villain", `How to make a man kneel without a sword.`, `How to make a lord kneel without drawing a sword.`, `*Her grin is wicked.* “Like my father.” *She writes it on the plan.* “Lesson one: the palanquin. We'll use him as the example.”`, `My father as a lesson. Ha. That's the best use he's ever been.`, { awe: 2, corruption: 1 }, { req: { flag: "fengling_life_father_used" } }],
          ["charm", `How to cheat at arm-wrestling.`, `How to cheat at arm-wrestling. Advanced course.`, `*She roars.* “Advanced!” *She writes it down.* “Taught by the queen herself. Practical examination with the banner-lord.”`, `My girls will cheat as well as I do. The provinces aren't ready.`, { affection: 3 }],
          ["noble", `Build it on the Grey Ford road.`, `Build it beside the Grey Ford road your legions laid.`, `*She looks at the map.* “On the road.” *A slow smile.* “Every ration cart goes past. Every girl sees them come, every season.” *She nods.* “Yes.”`, `The road my legions built, the school my girls learn in. My mother's road. Paved.`, { trust: 3 }, { req: { flag: "fengling_life_legions_build" } }],
          ["villain", `Siegecraft, from the holdout campaign.`, `Siegecraft. Teach them how you took the holdouts' walls.`, `*Her eyes light.* “Practical lessons.” *She sketches a wall on the plan.* “The holdouts' gates are still lying in the mud. We'll use them for drills.” *She grins.* “Camp girls, breaching sect gates. Heaven's weeping.”`, `My girls will know how to break the walls that kept them out. Good.`, { awe: 2, corruption: 1 }, { req: { flag: "fengling_life_legions_march" } }],
          ["noble", `That no girl ever waits for a palanquin.`, `That no girl there ever has to wait for a palanquin.`, `*She's quiet for a moment.* *Then she writes it at the top of the plan, in her careful, crooked hand.* “Lesson one. Nobody's coming. Build your own banner.” *She looks at you.* “My father taught me that. By leaving.”`, `He sent the old man home with millet. Now the old man's a lesson. The kind one.`, { trust: 3, affection: 1 }, { req: { flag: "fengling_life_father_spurned" } }],
        ],
        [
          `*She finishes the banner. The characters are crooked and the cloth is puckered and she holds it up proudly.* “Fourteenth banner. First one we didn't take or make for war.” *She looks at you.* “When we're old and fat and nobody fears us, this is the one I want them to remember. Tell us it's enough.”`,
          ["intimate", `It's more than enough. It's you.`, `It's more than enough, Ling. It's you, all of you.`, `*She lowers the banner slowly.* “All of us.” *She grins, wet-eyed.* “Even the cheating?” *Especially the cheating.* *She kisses you, banner and all.*`, `All of me. He wants all of it. Even the camp-follower's daughter. Especially her.`, { affection: 4 }],
          ["noble", `It's the best banner you've ever made.`, `It's the best banner you've ever made, and you've made thirteen.`, `*She looks at it, then at the twelve on the walls and the crooked thirteenth.* “Better than conquest.” *She hangs it beside the thirteenth.* “Best one. You're right.”`, `Better than all the ones I took. He's right. He's always annoyingly right.`, { trust: 3, affection: 1 }],
          ["villain", `Enough for now. Then we conquer again.`, `Enough for now. Then we go and conquer something else.`, `*She laughs from the belly.* “Both!” *She hangs the grey banner beside the red ones.* “Schools in peacetime, sieges in war. That's a queen.” *She salutes you with the needle.*`, `He never wants me to stop being dangerous. Thank the sky.`, { awe: 2, affection: 2 }],
        ],
      ]
    ),
    talk(
      "fengling_life10",
      "Kneeling Before Heaven, After",
      { afterTalk: "fengling_life09", restHours: 48, recruited: false, minChapter: 13 },
      "The War-Queen has read her own page beyond the sky and laughed in its face. She has decided what she kneels for now, and before whom.",
      [
        [
          `*In the library beyond the sky, Feng Ling found her book and read it standing up, laughing louder with every page, until the shelves rang.* *Now, back in her tent, she recites the last line from memory.* “‘And the War-Queen knelt before the war-god, and her twelve banners became his, and she was content.’” *She snorts.* “Content. CONTENT.”`,
          ["charm", `You've never been content a day in your life.`, `You've never been content a single day in your life.`, `*She cackles.* “Never! Content is for cows!” *She throws herself onto the pelt.* “Happy, yes. Furious, often. Content? Heaven doesn't know us at all.”`, `He knows me. Heaven didn't. That's the whole difference.`, { affection: 3 }],
          ["noble", `You knelt. Before Heaven, beside me.`, `You did kneel, Ling. Before Heaven, beside me. On your terms.`, `*She stops laughing.* “Beside you.” *She looks at the crooked thirteenth banner.* “It got the kneeling right. It got everything else wrong.”`, `Heaven wrote the kneeling. I wrote the direction.`, { trust: 3 }],
          ["noble", `The pen's broken. No page holds you now.`, `The pen's broken. No page holds you, or anyone, any more.`, `*She whoops and punches the tent roof.* “FREE!” *Then, quieter:* “Every camp girl too. Nobody's written as a cook's daughter forever.” *She grins.* “Good. They'll need the school.”`, `Fate's free. My girls are free. My school just got more important.`, { trust: 3, righteous: 1 }, { req: { flag: "ending_pen_broken" } }],
          ["villain", `I devoured the Script. Your page is mine.`, `I devoured the Script, Ling. Your page belongs to me now.`, `*Her eyes go hot and dark.* “Yours.” *She grabs your collar.* “Then write it right. ‘She knelt to no one but her god, and her god knelt back.’”`, `He ate Heaven. I sleep beside the new sky. The Wastes will sing about it for ever.`, { awe: 3, corruption: 2, demon: 1 }, { req: { flag: "ending_script_devoured" } }],
          ["charm", `I kept the pen. Want “content” crossed out?`, `I kept the pen. Want me to cross out “content”?`, `*She considers it with enormous seriousness.* “Cross it out. Write 'loud.'” *She grins.* “‘And the War-Queen was loud, forever, and the banner-lord did the paperwork.’”`, `Secret author of the world, and he'll still do my ledgers. Perfect man.`, { affection: 3 }, { req: { flag: "ending_pen_kept" } }],
        ],
        [
          `*She sits up on the pelt.* “Fourteen banners. A school. Roads, or conquests, or both.” *She looks at you, oddly serious.* “Heaven's done. What's a War-Queen for, banner-lord, when there's no sky left to fight?”`,
          ["noble", `The girls at your school. Every one of them.`, `For the girls at your school. Every single one.`, `*She nods slowly.* “The girls.” *A slow, real smile.* “Yes. That's a war that never ends. Ignorance. Poverty. Fathers in palanquins.” *She cracks her knuckles.* “We'll enjoy it.”`, `A war I'll never finish. He gave me the best kind.`, { trust: 3, affection: 1 }],
          ["villain", `There's always another sky. We'll find it.`, `There's always another sky, Ling. We'll find it together.`, `*Her laugh shakes the tent.* “Another sky!” *She grabs your hand.* “Promise. We'll be terrible old conquerors, you and us.”`, `He promised me more war. That's a wedding vow in the Wastes.`, { awe: 2, corruption: 1 }],
          ["intimate", `For me. Loud, every morning, forever.`, `For me. Loud, every morning, forever.`, `*She lets out a breath.* “Every morning.” *She leans into you.* “Bugler at dawn. Loaded dice. Ledgers.” *Softly:* “Forever.”`, `Forever. In a tent. With him. My mother would laugh until she cried.`, { affection: 4 }],
        ],
        [
          `*She stands and takes the crooked thirteenth banner from its pole, folds it, and lays it on the tiger pelt like a bed.* “Once, before twelve legions, we knelt beside you facing the sky.” *Her grin is wicked and warm.* “Tonight there's no sky. Just you.” *She tugs her pauldron loose.* “Kneel with us, banner-lord. The other way.”`,
          ["intimate", `Facing you, then. Always.`, `Facing you, then, Ling. Always.`, `*She laughs, low and delighted, and pulls you down onto the folded banner.* “Always,” she says against your mouth. “We'll hold you to it, every morning, very loudly.”`, `On our banner. Facing him. No sky above us but the tent. Perfect.`, { affection: 4, trust: 1 }, { fade: true }],
          ["villain", `On our banner? You'll stain it.`, `On the thirteenth banner, my queen? We'll stain it.`, `*Her grin is pure sin.* “Good. Let the Wastes wonder.” *She hauls you down by the collar.* “Every banner worth having has a story nobody tells.”`, `Stain it. Make it ours. The legions can guess.`, { affection: 3, awe: 1, corruption: 1 }, { fade: true }],
          ["noble", `Let me hang it back first. It's yours.`, `Let me hang it back first. It's yours; it belongs where they can see it.`, `*She blinks, then laughs and helps you rehang it, crooked.* “Fussy.” *Then she drags you onto the bare pelt beneath it.* “There. Now it can watch.”`, `He wanted my banner up where it belongs. Then he wanted me. Right order.`, { trust: 2, affection: 3 }],
        ],
      ]
    ),
  ],
  // ===================================================================================
  // MEI YING · Imperial Concubine — the First Fox of the Inner Court; purring, theatrical, plain when moved
  // New flags: meiying_life_sleeps_plain / meiying_life_sleeps_glamoured (her face at night),
  // meiying_life_courts_shuyao / meiying_life_lantern_secret (the ghost), meiying_life_warren_rebuilt /
  // meiying_life_kit_freed (the last kit), meiying_life_eats_destiny / meiying_life_refused_chiyue (new tails).
  // ===================================================================================
  meiying: [
    talk(
      "meiying_life01",
      "One Tail on the Pillow",
      { minMilestones: 5, restHours: 24 },
      "Mei Ying has decided which face she wears when she sleeps beside you. She is very cross that you were awake to see her decide.",
      [
        [
          `*You wake in the grey before dawn to find a single silver-violet tail wrapped twice around your waist and a fox-eared consort entirely on top of the covers, having stolen all of them.* *She's awake, watching you.* “Don't move, darling liar. You'll wake the tail.” *Her eyes gleam.* “It's very possessive before breakfast.”`,
          ["charm", `The tail. Of course. Not you.`, `The tail is possessive. Not you. Of course.`, `*She sniffs.* “Me? I'm nine hundred years old. I'm above such things.” *The tail tightens. She glares at it.* “Traitor.”`, `My own tail, informing on me. I'll have it disciplined.`, { affection: 3 }],
          ["intimate", `Let it hold on. I'm not going anywhere.`, `Let it hold on. I'm not going anywhere, Mei.`, `*Something shifts in her face, quick and unguarded, before the purr comes back.* “You say that now.” *She lays her head on your chest anyway.* “Say it again at noon. Tails have long memories.”`, `Not going anywhere. He keeps saying it like it's simple. Maybe it is.`, { affection: 3, trust: 1 }],
          ["villain", `You stole the covers. I'm stealing the tail.`, `You stole every cover. I'm stealing the tail in return.`, `*You catch it. She yelps, then laughs, delighted and outraged.* “Thief!” *She doesn't take it back.* “Fine. A trade. Little villain, you have no idea how rare that is.”`, `He stole from a fox. Nobody steals from a fox. I could marry him again.`, { affection: 2, awe: 1 }],
        ],
        [
          `*As the light grows, she sits up and you see it happen: the glamour flickering back on, piece by piece, as if by habit. The scar softens; the eyes brighten unnaturally; a hint of perfume rises from nowhere.* *She catches you watching and stops, half-masked.* “...Habit,” she says, plain and quiet. “Nine hundred years of mornings.”`,
          ["intimate", `You don't need it here. Not in this bed.`, `You don't need it here, Mei. Not in this bed. Not with me.`, `*She looks down at her hands, half real, half beautiful.* “I know.” *Very low:* “Knowing doesn't make my face stop.”`, `He sees me flicker. He doesn't flinch. I don't know what to do with that.`, { affection: 3, trust: 2 }],
          ["charm", `Both faces are lovely. One is mine.`, `Both faces are lovely. Only one of them is mine.`, `*She tilts her head, considering.* “Which?” *You don't answer. She narrows her eyes.* “That's cheating, darling. You're supposed to say.”`, `He knows which one. He'll never say. I'll have to keep both to find out.`, { affection: 3 }],
          ["noble", `Wear what makes you feel safe.`, `Wear whatever makes you feel safe. I'll love either.`, `*She stops entirely.* “Safe.” *She tastes the word like poison she isn't sure of.* “Foxes aren't safe. We're clever.” *Pause.* “...Are those different?”`, `Safe. He wants me safe. Not clever. Not beautiful. Safe.`, { trust: 3 }],
          ["intimate", `The scar. You promised me the scar.`, `The scar, Mei. You promised me that face.`, `*She closes her eyes.* *The glamour falls away completely: one tail, one scar, eyes too bright.* “So I did.” *She sounds almost angry.* “You never let me forget a single promise, do you?”`, `I promised him my real face. In bed, too, apparently. Terrible bargain. Best one I ever made.`, { affection: 4 }, { req: { flag: "meiying_real_face" } }],
          ["charm", `Ye Mo's face again? With my ribbon?`, `Is it Ye Mo's face this morning? With my ribbon?`, `*She bursts out laughing, and the glamour shatters into violet sparks.* “Never in bed! Gods. She'd sense it from the Abyss.” *She flops back down.* “Court only. In bed you get the fox.”`, `He remembered that joke. He wants the real fox in bed. Of course he does.`, { affection: 3 }, { req: { flag: "meiying_wore_the_empress" } }],
        ],
        [
          `*She lies back down, half-glamoured, staring at the canopy.* “Decide for me, little villain.” *Her voice is light, but her hand has found your wrist.* “In this bed. Mornings. Which face?”`,
          ["intimate", `Your own. Every morning. Scar and all.`, `Your own. Every morning, scar and all.`, `*She lets out a long breath and lets the last of the glamour go, and it's like watching a bird stop flapping and simply float.* “Every morning.” *Plain, quiet:* “It'll take me a while. I'll flicker. Don't laugh.”`, `Every morning, plain. I'm terrified. Hold the tail.`, { affection: 4, trust: 2 }, { setFlag: "meiying_life_sleeps_plain" }],
          ["charm", `Surprise me. Every morning, a new one.`, `Surprise me. A new face every morning, and I'll guess which is you.`, `*Her eyes light up wickedly.* “A game.” *She purrs.* “Every morning, a different woman in your bed, and you have to find me.” *She kisses your nose.* “You'll never lose. I'll never stop trying.”`, `A game every morning. He gives me masks to play with, not hide in. Clever man.`, { affection: 3 }, { setFlag: "meiying_life_sleeps_glamoured" }],
          ["noble", `Whatever you wake up wearing. I'll take it.`, `Whatever you wake up wearing. I'll take it, and you.`, `*She thinks about it, then nods slowly.* “Whatever I wake in.” *She curls up against you.* “Then some mornings you'll get the fox, and some mornings the courtesan. And you won't mind.” *A little wondering:* “You really won't.”`, `No rules. Just whichever me shows up. Nine hundred years of choosing a face before I open the door, and he says the door can wait.`, { trust: 3, affection: 1 }, { setFlag: "meiying_life_sleeps_plain" }],
        ],
      ]
    ),
    talk(
      "meiying_life02",
      "Which One Is Me, Tonight",
      { afterTalk: "meiying_life01", restHours: 24 },
      "Mei Ying played her oldest game, with new rules. She lost magnificently and has demanded a rematch every night since.",
      [
        [
          `*You come back to your chambers to find a dozen Mei Yings lounging across every surface: on the bed, the desk, the window seat, one hanging upside down from a rafter by her tail. Each is a little less dressed than the last.* *Twelve voices purr at once:* “Welcome home, darling liar. Pick one.”`,
          ["charm", `The one on the rafter. Obviously.`, `The one on the rafter. Obviously. It's showing off.`, `*The rafter-Mei pouts and bursts into violet sparks.* “Wrong!” *Eleven voices laugh.* “Showing off is a decoy. I'm too old to hang upside down.” *Pause.* “...I did consider it.”`, `Wrong on the first guess. He's letting me win. I'll let him think I didn't notice.`, { affection: 3 }],
          ["villain", `None. I'll wait until you get impatient.`, `None of them. I'll sit here until you get impatient.`, `*You sit. Twelve foxes watch you. After a long minute, one of them, on the far left of the bed, flicks an ear.* *Eleven illusions sigh and vanish.* “Cheat.” *The real one sulks.* “That's not how the game goes.”`, `He waited me out. A fox's patience, beaten by a man in a chair.`, { awe: 2, affection: 2 }],
          ["intimate", `The one who looks nervous.`, `The one who looks nervous. Third from the left.`, `*The room goes still.* *Eleven illusions fade, and the third from the left is left sitting on the edge of the bed in violet silk, ears flat, caught.* “I wasn't nervous,” she says, plainly. *She was.*`, `He found me by the fear. Not the beauty. He always finds the fear.`, { affection: 3, trust: 1 }],
        ],
        [
          `*Caught, she crosses the room to you, and with every step another glamour falls: the perfume, the shimmer, the impossible perfection of her skin, until only the real fox is left, scar and single tail.* “You always pick the real one.” *She climbs into your lap.* “Do you know how humiliating that is for a nine-tails?”`,
          ["charm", `Very. You should keep trying.`, `Very humiliating. You should keep trying. Every night.`, `*She laughs against your throat.* “Every night.” *She nips your ear.* “I'll get better. You'll get worse. One day you'll pick a fake.”`, `He'll never pick a fake. I'll never stop trying. That's our marriage.`, { affection: 3 }],
          ["intimate", `The real one's the only one I want.`, `The real one's the only one I've ever wanted, Mei.`, `*She goes quiet against you.* “The only one.” *Her tail curls around your waist, trembling.* “...Say it in the dark, too. I'll believe it more.”`, `Only one. Only me. Plain me. I'll pretend I'm not shaking.`, { affection: 4 }],
          ["villain", `Humiliating is the point. You like it.`, `Humiliating is the point, little fox. You like losing to me.`, `*Her breath catches, and her smile goes slow and wicked.* “Do I?” *She presses closer.* “Prove it, little villain.”`, `He knows. Of course he knows. Of every game I've ever rigged, the only one I love losing.`, { affection: 2, awe: 2 }],
        ],
        [
          `*She pushes you back onto the bed and straddles you, single tail flicking, eyes bright and real.* “New rule,” she purrs. “Every time you pick the real me, you win a forfeit.” *She tugs your sash loose.* “Tonight's forfeit: no illusions at all. Just me.” *A breath.* “Don't you dare be gentle about it.”`,
          ["intimate", `I'll take my forfeit slowly.`, `Then I'll take my forfeit slowly.`, `*She laughs, low and shaky.* “Slowly.” *She leans down until her hair curtains you both.* “Cruel. I love it.” *The candle gutters, and the last of the fox-fire goes out.*`, `No illusions. Slowly. I've never been so afraid of anything I wanted so much.`, { affection: 4, trust: 1 }, { fade: true }],
          ["villain", `Gentle was never on offer.`, `Gentle was never on offer, Mei.`, `*Her grin flashes.* “Good.” *Her claws drag lightly down your chest, and then you roll her over and she yelps and laughs and wraps every bit of herself, tail included, around you.*`, `He doesn't handle me like glass. He handles me like a fox. Finally.`, { affection: 3, awe: 2 }, { fade: true }],
          ["charm", `Pick one of my illusions, then. Oh wait.`, `My turn to make you guess which one of me is real. Oh, wait.`, `*She snorts and smacks your chest.* “You have no illusions. You have one face and it's smug.” *She kisses it.* “Fine. It's a nice face. Shut up.”`, `He mocks my game while I'm undressing him. Unbearable. Mine.`, { affection: 3 }, { fade: true }],
        ],
      ]
    ),
    talk(
      "meiying_life03",
      "The Ghost Next Door",
      { afterTalk: "meiying_life02", restHours: 36 },
      "Mei Ying asked you about the ghost. She made a decision about four hundred years of lanterns, and she made it with your hand in hers.",
      [
        [
          `*Midnight. Mei Ying is perched on your window ledge like a cat, watching the east wing where a single silver lantern burns at Shu Yao's door. A fox-fire lantern; Mei Ying's.* “I lit it again.” *She doesn't look at you.* “Four hundred years. You'd think I'd have a better hobby.”`,
          ["charm", `You could try knitting.`, `You could try knitting. Less romantic, more scarves.`, `*She laughs despite herself.* “Scarves for a ghost. She's always cold.” *Pause.* “...That's not a terrible idea.”`, `He made me laugh about her. Now I can talk about her.`, { affection: 2 }],
          ["intimate", `You love her.`, `You love her, Mei.`, `*She stops moving on the ledge.* *For a long moment the fox-fire is the only thing moving.* “...Yes,” she says, plain and terrified. “Isn't that ridiculous. I'm married to you.”`, `He said it first so I wouldn't have to. Then I said it anyway.`, { affection: 3, trust: 2 }],
          ["villain", `Four hundred years. She knows.`, `Four hundred years, little fox. She knows.`, `*Mei Ying's ears flatten.* “She can't know.” *She turns.* “Does she know? Darling liar. What do you know?”`, `He knows something. He always knows something. I hate it. Tell me.`, { awe: 2, affection: 1 }],
          ["noble", `You told her. Does it still scare you?`, `You told her, that night. “The lanterns are from me.” Does it still scare you?`, `*She laughs, short.* “Every night.” *She looks at the lantern.* “She said ‘I know,’ and closed the door. Very politely. And the next night there was a cup of tea on my sill.” *Plain:* “We've been drinking tea in silence for months.”`, `Tea in silence. Four hundred years and we've reached tea. I want more than tea.`, { trust: 3 }, { req: { flag: "meiying_confessed_the_lantern" } }],
          ["intimate", `Still a secret? You promised you'd be brave.`, `Still a secret, Mei? You asked me not to let you be a coward forever.`, `*She winces.* “I did say that.” *She pulls her knees up.* “It's only been forever-adjacent.” *She looks at you, ears low.* “Help me be brave. I'm not good at it. I'm good at everything else.”`, `He remembered. I asked him to hold me to it. He's holding.`, { affection: 3, trust: 1 }, { req: { flag: "meiying_kept_the_lantern" } }],
        ],
        [
          `*She slides off the ledge and sits on the floor at your feet, tail wrapped around her knees.* “You're my husband. Consort. Whatever the title is.” *She looks up.* “Is it allowed? Two hearts? A fox has nine tails, I could manage two, but I don't know what you...” *She stops.* “Say something. I'm babbling.”`,
          ["noble", `Your heart isn't a ration. Love her.`, `Your heart isn't a ration, Mei. Love her. It doesn't take from me.`, `*She stares up at you.* “It doesn't take.” *Her eyes fill, which she would deny at swordpoint.* “Everyone I ever knew thought love was something you stole. You think it's something you grow.”`, `He's giving me permission I didn't know I needed. From him. Only from him.`, { trust: 3, affection: 2 }],
          ["charm", `Two hearts. I'll be jealous. Of the ghost.`, `Two hearts, then. I'll be terribly jealous of a ghost.`, `*She laughs, wet.* “Jealous of Shu Yao!” *She wipes her face.* “She'd be delighted. She'd write it in her lantern ledger.” *She leans her head on your knee.* “Thank you, darling liar.”`, `He's pretending to be jealous so I won't feel guilty. Sweet, transparent man.`, { affection: 3 }],
          ["villain", `Both of you are mine. Court her, then.`, `Both of you are mine either way, little fox. So court her.`, `*Her ears perk straight up.* “Yours.” *A slow, delighted smile.* “A villain with two wives, and the wives courting each other.” *She purrs.* “The Script must be choking.”`, `He wants us both. He'll get us both. The Script can go cry in a corner.`, { awe: 2, affection: 2 }],
          ["intimate", `She's mine too. We'll all three work it out.`, `She's mine too, Mei. We'll all three work it out together.`, `*She laughs, startled.* “All three.” *She looks toward the east wing.* “The ghost, the fox and the villain.” *Quietly:* “She'd say 'if it please you' and mean 'yes.' She's been saying it to both of us for months.”`, `We're already a three. I've just been too scared to count.`, { affection: 3, trust: 2 }, { req: { flag: "bond_shuyao_complete" } }],
        ],
        [
          `*She stands, smoothing her robe, and picks up a fresh fox-fire lantern.* “So.” *Her voice is steadier than her hands.* “Tonight I either knock on her door with this and say something true, or I leave it on the sill and go back to bed. Choose for me, darling liar. I won't choose right.”`,
          ["noble", `Knock. Say it plainly. I'll wait up.`, `Knock. Say it plainly, the way you only do when it matters. I'll wait up.`, `*She takes a breath like a woman about to dive.* *Then she goes, and knocks once, and the door opens on silver light, and you hear her say, very plainly,* “Would you take a walk with me? Not a game. A walk.” *The door closes softly behind them both.*`, `A walk. I asked a ghost on a walk. I've stolen thrones with less nerve.`, { trust: 3, affection: 2 }, { setFlag: "meiying_life_courts_shuyao" }],
          ["intimate", `Go together. I'll walk you to her door.`, `I'll walk you to her door. Then you go in alone.`, `*She grabs your hand like a lifeline and doesn't let go until the door.* *There, she lets go, knocks, and when Shu Yao opens it she holds out the lantern and says nothing at all, and the ghost takes it, and takes her hand.*`, `He walked me there. He let go at the door. Exactly right. Always exactly right.`, { affection: 3, trust: 2 }, { setFlag: "meiying_life_courts_shuyao" }],
          ["villain", `Leave it on the sill. Make her come to you.`, `Leave it on the sill. Let the ghost come to you for once.`, `*She hesitates, then sets it down.* “Make her come.” *A slow, foxy smile.* “Four hundred years I've lit her door. Let her light mine.” *She goes back to bed, lying awake, listening.*`, `The ghost's move. I've waited centuries. I can wait a week. Can't I?`, { awe: 2, affection: 1 }, { setFlag: "meiying_life_lantern_secret" }],
        ],
      ]
    ),
    talk(
      "meiying_life04",
      "Earrings, Again",
      { afterTalk: "meiying_life03", restHours: 48, minChapter: 9 },
      "Mei Ying stole the Empress's earrings again, and settled what she thinks of the Patriarch's end. She's wearing both decisions.",
      [
        [
          `*Mei Ying sweeps into your study wearing a pair of black pearl earrings the size of quail eggs and an expression of serene innocence.* “Darling liar. Do these suit me?” *Behind her, faintly, from the direction of the guest wing, comes the sound of an Empress very quietly breaking something.*`,
          ["charm", `They suit you. They suited her too.`, `They suit you beautifully. They suited Ye Mo too, an hour ago.`, `*She preens.* “Better on me.” *She turns her head so they catch the light.* “Four centuries I've been stealing these. She keeps buying new ones. I think it's our love language.”`, `He knows exactly whose they are. He's not telling me to give them back. Partner in crime.`, { affection: 3 }],
          ["noble", `Give them back before she poisons lunch.`, `Give them back before the Empress poisons lunch.`, `*She sighs theatrically.* “Spoilsport.” *She doesn't take them off.* “She won't poison lunch. She'll poison dessert. She has standards.”`, `He worries about me. Or lunch. Mostly me.`, { trust: 2 }],
          ["villain", `Steal the matching necklace next.`, `Steal the matching necklace next. Complete the set.`, `*Her eyes go round with delight.* “The NECKLACE.” *She kisses you hard on the mouth.* “You beautiful terrible man. She sleeps in it. I'll need an illusion and a very long night.”`, `He's escalating my war with the Empress. I may have married the right villain.`, { awe: 2, affection: 2 }],
          ["villain", `She's my consort too. You're stealing family.`, `She's my consort too now, Mei. You're stealing from family.`, `*She laughs, unrepentant.* “Family is the best thing to steal from. They forgive you.” *Her ears dip.* “...Mostly.” *She touches an earring.* “She tied a ribbon on you. I tied a tail. We're even.”`, `Same court, same man, same earrings. Four hundred years and she's finally my sister-wife. Ha.`, { affection: 2, jealousy: 2 }, { req: { flag: "bond_yemo_complete" } }],
        ],
        [
          `*She sits on your desk, swinging her feet, and the playfulness drains out of her slowly.* “The Patriarch.” *Plain voice.* “I heard how his story ended up there. All of it.” *Her real tail curls tight.* “He drank my clan's years like tea. And now?”`,
          ["noble", `He grew old in an hour. Holding my sleeve.`, `He grew old in an hour, Mei, holding my sleeve.`, `*No glamour flickers; her face is just her face.* “Old.” *She touches her tail's ragged tip.* “Like he made everyone else.” *A long breath.* “That's... fair. That's more than fair.” *She doesn't cry. Almost.*`, `He forgave him. I don't. But I can live in a world where he's old and small.`, { trust: 3 }, { req: { flag: "cang_released" } }],
          ["villain", `I took back every year he stole. Including theirs.`, `I took back every year the Script paid him. Including your clan's.`, `*Her eyes go wide and gold.* “Theirs.” *She grabs your wrist, as if she might feel eight foxes' centuries in your pulse.* “You ate him.” *A slow, merciless, lovely smile.* “Good. Good. Did he taste of fear?”`, `My husband ate the man who ate my sisters. I've never loved anyone more.`, { awe: 3, corruption: 2 }, { req: { flag: "cang_devoured" } }],
          ["villain", `He rules for me now. On a leash.`, `He serves me now. On a very short leash.`, `*She tilts her head, considering.* “A leash.” *A thin smile.* “I want the other end some evenings.” *She leans in.* “Just to watch him flinch when a fox walks by.”`, `The Patriarch on a leash and my husband holding it. I'll borrow it. Often.`, { awe: 2, corruption: 1 }, { req: { flag: "cang_kept" } }],
          ["noble", `What ending would you have chosen for him?`, `If it had been yours alone, Mei, what ending would you have chosen for him?`, `*She thinks about it with startling honesty.* “Something theatrical. With mirrors.” *Then, quieter:* “And then I'd have regretted it for a century, and you'd have had to listen.” *She looks at you.* “It's better that it was yours.”`, `He asked what I'd have done. Not what I should feel. I could answer that.`, { trust: 3 }],
          ["intimate", `Whatever happened, you got your tails home.`, `Whatever happened to him, Mei, you got your tails home.`, `*She closes her eyes.* “Home.” *She leans against you.* “Under the Herb Terrace. In the sun.” *Quiet:* “That's what matters. Isn't it. Not him.”`, `He turns me back toward what matters. Every time. Infuriating. Necessary.`, { affection: 3, trust: 1 }],
        ],
        [
          `*She takes off the earrings and holds them in her palm.* “I wanted to wear his face to his funeral, once. Or I wanted to let him age quietly.” *Her mouth twists.* “Whichever I chose then, I need to choose again now. What do I do with all this... feeling, darling liar?”`,
          ["villain", `Wear it. Let the whole Citadel see the fox.`, `Wear it. Walk the Citadel in your own face, and let them see the fox who outlived him.`, `*Her smile goes slow and sharp.* “Outlived him.” *She puts the earrings back on.* “One tail, one scar, and the Empress's pearls, down the Citadel's main stair.” *She purrs.* “They'll talk for a thousand years.”`, `Wear my survival like jewellery. He gets it. He always gets it.`, { awe: 2, affection: 2, corruption: 1 }, { req: { flag: "meiying_hunts_the_patriarch" } }],
          ["noble", `Give it to the warren. Light a lantern for each.`, `Take it to the warren. Light a lantern for each of them, and tell them.`, `*She nods slowly.* “Tell them.” *She stands.* “Eight lanterns. And one for me.” *She looks at you.* “Come with me? Not to speak. Just to hold the matches.”`, `I'll tell my grandmother it's over. With him holding the matches.`, { trust: 3, affection: 2 }, { req: { flag: "meiying_mourns_the_warren" } }],
          ["intimate", `Give it to me. I'll carry it tonight.`, `Give it to me for tonight, Mei. I'll carry it.`, `*She looks at you, startled.* *Then she leans against you and lets out a breath that seems to come all the way up from the warren.* “You'll carry it.” *Very small:* “Just tonight. Then I'll take it back.”`, `He took it like it weighed nothing. It weighs nine hundred years. I let him hold it till dawn and pretended to sleep.`, { affection: 4 }],
          ["charm", `Give the earrings back. Gracefully. Shock her.`, `Give Ye Mo her earrings back. Gracefully. It'll shock her more than stealing.`, `*She stares at you, then laughs.* “Give them BACK.” *She considers.* “...With a note. ‘Returned. I have everything I want now.’” *A wicked smile.* “That'll hurt her far more.”`, `Giving something back. Unheard of. He'll ruin my reputation.`, { affection: 3 }],
        ],
      ]
    ),
    talk(
      "meiying_life05",
      "A Kit From the Warren",
      { afterTalk: "meiying_life04", restHours: 48 },
      "Mei Ying found a fox she thought was dead. What the last nine-tails does with her clan's future is now decided.",
      [
        [
          `*She comes back from the Abyss night market white-faced, carrying a bundle of torn grey fur that turns out, when it shifts, to be a thin young woman with two scorched fox-tails and terrified amber eyes.* “She was in a cage.” *Mei Ying's voice is plain, flat, shaking.* “For sale. A two-tail. From my warren. I thought they were all...” *She stops.*`,
          ["noble", `Bring her in. Food, water, safety.`, `Bring her in. Food, warm water, and a locked door she holds the key to.`, `*Mei Ying lets out a breath.* “The key.” *She sets the girl down by the brazier and gives her the key from her own sleeve.* “Yours. Lock us all out if you like.” *The girl clutches it like a weapon.*`, `A key. He thought of a key. I'd have thought of nine tricks and forgotten the key.`, { trust: 3, righteous: 1 }],
          ["intimate", `Mei. Breathe. She's alive.`, `Mei. Breathe. She's alive, and she's here.`, `*Mei Ying breathes.* *Then she sits down hard on the floor beside the girl and puts her real tail around both of them, and doesn't say anything at all for a long while.*`, `Alive. One of us. Alive. I can't stop shaking.`, { affection: 3, trust: 1 }],
          ["villain", `Who was selling her? I want a name.`, `Who was selling her, Mei? I want a name.`, `*Mei Ying's eyes go gold and terrible.* “A name.” *She smiles without any warmth at all.* “Old Hu, by the Bone Gate. He keeps the cages in his cellar.” *She looks at you.* “He won't, soon.”`, `He wants the slaver. I want the slaver. We'll share.`, { awe: 2, corruption: 1 }],
        ],
        [
          `*Days later. The girl, Hu Lian, nineteen, sleeps in a heap of cushions in Mei Ying's pavilion, two tails curled over her nose. Mei Ying watches her from the doorway.* “She calls me 'elder aunt.' She has no idea who I am. The last scion. She thinks I'm a rich courtesan.” *A crooked smile.* “Should I tell her?”`,
          ["noble", `Tell her. She deserves to know what she is.`, `Tell her. She deserves to know what she comes from.`, `*Mei Ying nods slowly.* “What she comes from.” *A breath.* “A burned warren and eight stolen tails under a herb terrace.” *Plain:* “And me. Yes. She should know there's a me.”`, `She's not alone. Neither am I. I didn't know that until today.`, { trust: 3 }],
          ["charm", `Let her think you're a courtesan a bit longer.`, `Let her think you're a rich courtesan a bit longer. It's flattering.`, `*She snorts.* “It IS flattering.” *She leans on the frame.* “She asked me to teach her to walk like that. Hips.” *Fond, exasperated:* “I'm going to be a terrible influence.”`, `A terrible influence. Grandmother was a terrible influence on me. Tradition.`, { affection: 3 }],
          ["intimate", `You love her already.`, `You already love her, Mei. I can see it.`, `*Her ears go flat.* “Nonsense.” *The girl murmurs in her sleep; Mei Ying's tail twitches toward her before she can stop it.* “...A little. Shut up.”`, `He caught my tail moving. Nothing's hidden from him. Not even this.`, { affection: 3 }],
        ],
        [
          `*Evening. Mei Ying sits with you on the Herb Terrace, among the grave lanterns of the eight buried tails.* “If there's one, there could be more. Sold, hidden, scattered.” *Her voice is very quiet.* “I could look. I could rebuild it. The warren. Here.” *She looks at you, afraid of the answer.* “Or I let her be free and go wherever she likes, and the Nine-Tails end with me.”`,
          ["noble", `Rebuild it. Here, under Cloudpeak's protection.`, `Rebuild it, Mei. Here, under Cloudpeak's protection, for every fox who wants a home.`, `*She lets out a long, shaking breath.* “A warren. On a sect mountain.” *She laughs, wet.* “Grandmother would faint.” *She takes your hand.* “Yes. Yes. I'll find every one. Every cage.”`, `A warren again. Under his sky. I'll be grandmother one day. Gods.`, { trust: 3, affection: 2, righteous: 1 }, { setFlag: "meiying_life_warren_rebuilt" }],
          ["villain", `Rebuild it, and make it feared this time.`, `Rebuild it. And this time make sure everyone fears to touch a fox again.`, `*Her eyes go gold.* “Feared.” *A slow smile.* “A warren of illusionists under the Sovereign's banner. Nobody will ever sell one of us again.” *She squeezes your hand.* “Starting with Old Hu.”`, `Never again. He means it. So do I. The Abyss will learn.`, { awe: 3, corruption: 2 }, { setFlag: "meiying_life_warren_rebuilt" }],
          ["intimate", `Let her be free. She was in a cage.`, `Let her be free, Mei. She just got out of a cage. Don't build her another.`, `*Mei Ying holds perfectly still.* *Then she nods, and it's clearly the hardest thing she's done in a century.* “Free.” *She looks at the lanterns.* “Grandmother wanted a warren. But she'd want this more.” *Quiet:* “I'll give her the choice. And a purse. And my address.”`, `Not a warren. A girl with a choice. That's what they burned. I'll give it back.`, { affection: 3, trust: 2 }, { setFlag: "meiying_life_kit_freed" }],
        ],
      ]
    ),
    talk(
      "meiying_life06",
      "The Better Mask",
      { afterTalk: "meiying_life05", restHours: 36, minChapter: 11 },
      "Mei Ying learned you wore a better mask than hers for ten thousand years. She is professionally outraged and personally very moved.",
      [
        [
          `*After the Starfall Court, Mei Ying corners you in a corridor with her arms crossed and her tail lashing.* “Ten thousand years.” *Her voice is theatrical, wounded.* “{fullName}. Founder. Erased. And I, the greatest illusionist alive, never noticed.” *She jabs your chest.* “You out-masked me, darling liar. Me!”`,
          ["charm", `I had a head start. Ten thousand years.`, `To be fair, I had a ten-thousand-year head start.`, `*She sniffs.* “Excuses.” *She circles you, inspecting.* “The young master face. The gentle bow. All of it a mask over an old, old man.” *Her eyes gleam.* “I married an antique. I'm thrilled.”`, `An antique villain. Older than my grandmother. And I thought I was the oldest liar in the bed.`, { affection: 3 }],
          ["noble", `It wasn't a mask. I forgot too.`, `It wasn't entirely a mask, Mei. I forgot most of it myself.`, `*Her tail stops lashing.* “Forgot.” *She looks at you differently, quieter.* “Heaven took your face from you. Not just your name.” *Plain:* “That's worse than any illusion.”`, `He didn't hide it. It was stolen. I know what that's like. Eight tails' worth.`, { trust: 3 }],
          ["villain", `You noticed. You married the mask anyway.`, `You noticed something, little fox. You married me anyway.`, `*Her mouth twitches.* “I noticed teeth.” *She steps closer.* “I didn't notice they were ten thousand years old.” *She bares her own.* “I'd have married you faster.”`, `He knew I'd smelled the predator. He's right. I chose it.`, { awe: 2, affection: 1 }],
        ],
        [
          `*She drags you into her pavilion of mirrors and makes you stand in the middle, a thousand reflections of you.* “Show me.” *Her voice drops.* “The old face. The founder. You must remember it a little. I want to see who I'm sleeping with.”`,
          ["intimate", `Then hold my hand. I'll try.`, `Then hold my hand while I try.`, `*She does.* *You can't show her a face, not really, but you tell her: a younger man, ink on his fingers, who laughed too much and trusted everyone.* *She listens to all of it, watching a thousand mirrors.* “He sounds lovely,” she says quietly. “I'd have eaten him alive.”`, `He showed me with words. I saw it. The boy before the villain. I'd have ruined him. I'll protect him instead.`, { affection: 3, trust: 2 }],
          ["charm", `Make me an illusion of it. You'll do it better.`, `You make the illusion. You'll do a better job than I would.`, `*Her eyes light up.* “A commission.” *She studies you, then sculpts violet light in the air: a younger man, softer, ink-stained, laughing.* *She stares at her own work.* “...Oh. You were sweet.” *Horrified:* “You were SWEET.”`, `He was sweet once. The Script ruined him. I'm going to un-ruin him. A little.`, { affection: 3 }],
          ["villain", `That face is gone. This one ate it.`, `That face is gone, Mei. This one ate it.`, `*She shivers, not unhappily.* “Ate it.” *She looks at your reflections, a thousand smiling villains.* “Good. I'd have been bored by the sweet one in a week.” *She kisses your jaw.* “I like this one. It bites.”`, `He killed his own innocence to survive. Like a fox chewing off a leg. I understand him perfectly.`, { awe: 2, corruption: 1 }],
        ],
        [
          `*She sits on the floor of the mirror room, among your reflections, looking up.* “Nine hundred years I've been the best liar in every room.” *Plain:* “Now there's a better one in my bed. What does that make me, darling?”`,
          ["noble", `The only one who saw through me.`, `The only one who ever saw through me, Mei. In ten thousand years.`, `*She stares up at you.* “The only one.” *A slow, wondering smile.* “...Ye Mo saw teeth. Chi Yue remembered. But nobody saw through.” *She stands and kisses you, plainly.* “Mine, then.”`, `I saw him. Of all the liars in the world, I'm the one who saw him.`, { trust: 3, affection: 2 }],
          ["charm", `My apprentice. Lessons start tonight.`, `My apprentice. Lessons in deception start tonight.`, `*She laughs, outraged and delighted.* “APPRENTICE?” *She pulls you down onto the floor.* “I'll teach YOU things. Fox things. You won't survive the first lesson.”`, `Apprentice. The cheek of him. I'll make him regret it all night.`, { affection: 3 }],
          ["intimate", `My partner in every lie that matters.`, `My partner in every lie that matters, and the one truth I tell.`, `*She goes quiet.* “One truth.” *She leans her head against your knee.* “Say it, then. The truth. I want to hear what a ten-thousand-year liar sounds like when he isn't.”`, `He sounds exactly the same. That's how I know. Gods.`, { affection: 4 }],
        ],
      ]
    ),
    talk(
      "meiying_life07",
      "Someone Else's Face",
      { afterTalk: "meiying_life06", restHours: 48 },
      "Mei Ying tested you with another woman's face, and you passed in a way she didn't expect. The apology was long, and mostly unspoken.",
      [
        [
          `*In the moon garden at dusk, Shen Yi bows to you, formally, and asks in her precise way whether the Sect Master might walk with her.* *Halfway down the path, her white robe flickers violet at the hem.* *You stop.* “Mei.”`,
          ["charm", `Shen Yi never sways her hips like that.`, `Shen Yi has never once swayed her hips like that.`, `*The illusion bursts into sparks and Mei Ying stands there, ears flat, caught.* “...I was in character!” *She is scarlet.* “The fairy has hips! Somewhere! Under all the ribbons!”`, `Caught by the hips. Emperors never caught me, and I get caught by the HIPS.`, { affection: 2 }],
          ["villain", `Testing me with another woman's face?`, `Testing me with another woman's face, little fox?`, `*She drops the illusion, chin up, defiant.* “Yes.” *Her tail lashes.* “You smile at her. At breakfast. When she bows. That small smile.” *Her voice cracks.* “You never smile like that at me.”`, `I said it. The jealous ugly thing. He made me say it by not playing along.`, { awe: 2, jealousy: 1 }],
          ["noble", `That's cruel to her, Mei. And to me.`, `That's cruel to her, Mei. And to you.`, `*She flinches.* *The illusion falls away, and she stands there in violet silk, small.* “To me?” *She wraps her arms around herself.* “...Yes. It is, isn't it.”`, `Cruel to me. He saw it before I did. He always does.`, { trust: 2, affection: -1 }],
        ],
        [
          `*She sits on the edge of the moon pond, not looking at you.* “I'm nine hundred years old. I've stolen emperors from empresses. And I'm jealous of a twenty-five-year-old who apologises to her own sword.” *She laughs, bitter.* “Pathetic. Go on. Say it.”`,
          ["intimate", `Her, because she tries. You, because you're you.`, `I smile at her because she's trying so hard. I smile at you because you're you.`, `*She looks up.* “Different smiles.” *She thinks about it.* “...Mine's the crooked one.” *A wet laugh.* “I thought that one was a grimace.”`, `The crooked one is mine. I've been jealous of the wrong smile.`, { affection: 3, jealousy: -2 }],
          ["villain", `Jealousy suits you. Sulk prettier.`, `Jealousy suits you. But you can sulk prettier than that.`, `*She glares, then, against her will, laughs.* “Prettier.” *She arranges herself artistically on the pond's edge, tragic, lit by moonlight.* “Better?” *It is, and you tell her.*`, `He teases me out of the sulk. Infuriating man. It works every time.`, { affection: 2, awe: 1 }],
          ["noble", `You know her face isn't the one I want.`, `You know her face isn't the one I wake up wanting.`, `*She stops smiling; it is like watching a lantern go out.* “Which one do you wake up wanting?” *She knows. She wants to hear it.* *You say it. She closes her eyes.* “The real one. With the scar. The one I show you in the mornings.”`, `Every morning I show him the scar. And he wants it. Not the fairy. Me.`, { trust: 3, affection: 2 }, { req: { flag: "meiying_life_sleeps_plain" } }],
          ["charm", `You wake up as a different woman daily. I'm used to it.`, `Mei, you wake up as a different woman every morning. I'm used to strangers in my bed.`, `*She bursts out laughing despite herself.* “That's our game!” *She wipes her eyes.* “You always find me. Every morning. Even when I'm someone else.” *Quiet:* “Even today.”`, `He finds me under every face. Even jealousy can't hide me from him.`, { affection: 3, jealousy: -1 }, { req: { flag: "meiying_life_sleeps_glamoured" } }],
        ],
        [
          `*She stands and faces you on the moonlit path, plain, unglamoured, ears low.* “I'm sorry.” *She doesn't say it prettily.* “I'll apologise to the fairy tomorrow. Properly. With earrings.” *Her tail curls around your wrist.* “Tonight, I'd like to apologise to you. Let me.”`,
          ["intimate", `Then apologise. Slowly. No tricks.`, `Then apologise. Slowly, and with no tricks at all.`, `*She takes your hand and leads you back to her pavilion, and turns every mirror to the wall, one by one, before she turns to you.* “No tricks,” she whispers. “Nothing to see but me.”`, `Mirrors to the wall. Just me and him. The scariest room I've ever been in.`, { affection: 4, trust: 2 }, { fade: true }],
          ["villain", `You'll apologise on your knees, fox.`, `On your knees, then, little fox. You owe it.`, `*Her breath catches, and the defiance in her eyes turns wicked and grateful at once.* “On my knees.” *She sinks down on the moonlit path, tail curling.* “Only for you. Only because I'm sorry. And only because I'll enjoy it.”`, `He makes my apology a game. A game I can win by losing. Clever, cruel, mine.`, { affection: 3, awe: 2, corruption: 1 }, { fade: true }],
          ["noble", `Nothing to apologise for. Come to bed.`, `There's nothing left to apologise for. Come to bed.`, `*She stares.* “Nothing.” *She takes your hand.* “You forgive too fast. It's a terrible strategy.” *She leads you home anyway, and falls asleep curled around your arm, plain-faced, before you've even blown out the candle.*`, `Forgiven before I finished. Who does that? I'll never deserve him. I'll keep him anyway.`, { trust: 3, affection: 2 }],
        ],
      ]
    ),
    talk(
      "meiying_life08",
      "Nine Tails, Offered",
      { afterTalk: "meiying_life07", restHours: 48, minChapter: 12 },
      "The Matriarch of the Crimson Eclipse offered Mei Ying her tails back, at a price. The fox has given her answer.",
      [
        [
          `*After the Echo war, Mei Ying returns from the Matriarch's scarlet throne with her pupils slitted and her single tail bristling.* “Chi Yue.” *She paces.* “She looked at me and said, 'You're a nine-tails with one tail. How embarrassing.' And then she offered to fix it.”`,
          ["villain", `Fix it how?`, `Fix it how, Mei? Nothing's free with her.`, `*She stops pacing.* “Destiny.” *Her voice drops.* “The Echoes left threads behind. Heroes' luck, loose in the Abyss. She says a fox who eats enough of it grows tails. Real ones. Mine.” *One tail flicks.* “Eight tails, darling. Back.”`, `He went straight to the price. Of course. I've been trying not to look at it.`, { awe: 2 }],
          ["charm", `You're beautiful with one.`, `You're beautiful with one, Mei. Embarrassingly so.`, `*She glares.* “Don't be sweet. I'm considering something terrible.” *But her tail curls around your ankle.* “...Embarrassingly beautiful. Fine. Keep talking.”`, `He says one is enough. Is it? It was, before she offered nine.`, { affection: 3 }],
          ["intimate", `You look frightened. Talk to me.`, `You look frightened, Mei. Talk to me.`, `*She stops.* “Frightened.” *She laughs, plain, shaky.* “She looked at me like Grandmother used to. Like I was a disappointment who could be fixed.” *She sits.* “I've wanted to be fixed since before the warren burned.”`, `He saw the fear under the outrage. Of course he did.`, { affection: 3, trust: 1 }],
        ],
        [
          `*She sits on the bed, holding her one ragged tail in both hands.* “It's what Cang did. Eating destiny. Eating other people's years.” *Plain:* “Except these are Heaven's heroes, and they're already dead, and nobody needs their luck any more.” *She looks at you.* “Is it different? Tell me it's different.”`,
          ["villain", `It's different. Heaven grew it. Eat the harvest.`, `It's different. Heaven grew that luck to feed its heroes. Eat the harvest.`, `*Her eyes go gold and hungry.* “The harvest.” *She grips your hand.* “You've been doing it all along, haven't you. Harvesting.” *A slow, frightened, delighted smile.* “Then we'll feast together.”`, `He's done it. He's fine. Better than fine. So will I be.`, { awe: 3, corruption: 3, demon: 1 }],
          ["noble", `It's the same hunger. You know it is.`, `It's the same hunger that burned your warren, Mei. You know it is.`, `*She flinches as if struck.* *Then she nods, very slowly.* “Same hunger.” *She lets go of her tail.* “I knew. I wanted you to say it.” *A breath.* “Thank you for saying it.”`, `He said the hard thing. I'd have eaten them and hated myself for a thousand years.`, { trust: 3, righteous: 1 }],
          ["intimate", `It's your choice. I'll love either fox.`, `It's your choice, Mei. I'll love either fox. One tail or nine.`, `*She stares at you.* “Either.” *Her eyes fill.* “You'd love a monster.” *You point out that she's been one for nine hundred years.* *She laughs, wet.* “True. Very true.”`, `He'd love me with nine tails or one. That's the only thing that makes this choice mine.`, { affection: 3, trust: 1 }],
          ["noble", `Think of Hu Lian. What would you teach her?`, `Think of Hu Lian and the others in the warren. What would you want to teach them?`, `*She goes quiet.* “The kits.” *She looks toward the Herb Terrace, where a few new fox-fire lanterns burn.* “If I eat destiny, they'll learn to.” *She closes her eyes.* “...That's my answer, isn't it.”`, `The warren will learn from me. That's what grandmothers are for. I'd better be a good one.`, { trust: 3, affection: 1 }, { req: { flag: "meiying_life_warren_rebuilt" } }],
        ],
        [
          `*Dawn. She stands at the window with the Matriarch's invitation, a scarlet seal on black silk, in her hand.* “Yes or no, darling liar. Your little fox needs her villain to tell her which she wants.”`,
          ["villain", `Yes. Grow your tails back. All eight.`, `Yes. Go to Chi Yue. Grow every tail back.`, `*She breathes in, sharp.* *Then she laughs, low and wild, and the seal flares scarlet in her hand.* “All eight.” *She kisses you hard.* “When I come back, I'll have nine tails and you'll have nowhere to hide from any of them.”`, `Nine tails. Real ones. Fed on Heaven's heroes. Grandmother would be proud. Terrified, and proud.`, { awe: 3, affection: 2, corruption: 4, demon: 2 }, { setFlag: "meiying_life_eats_destiny" }],
          ["noble", `No. Your one tail is the one that's yours.`, `No. Your one tail is the one that's truly yours, Mei.`, `*She looks at the seal for the life of a fox-fire lantern.* *Then she drops it into the brazier.* “Mine.” *She curls her one ragged tail around your waist.* “One tail. One scar. One husband.” *Plain, sure:* “Enough.”`, `I said no to the oldest monster in the world. For one tail. For him. For me.`, { trust: 4, affection: 2, righteous: 1 }, { setFlag: "meiying_life_refused_chiyue" }],
          ["charm", `Ask her for one tail. Haggle.`, `Haggle. Ask for one tail, not eight. Make her work for it.`, `*She stares at you, then laughs, delighted.* “Haggle with the Matriarch!” *She considers.* “One tail. Earned, not eaten. Let her teach me to grow it slowly.” *She grins.* “She'll be furious. She'll respect it.”`, `One more tail, the slow way. Thirty thousand years of teacher. He gets the best deals.`, { affection: 3, awe: 1 }, { setFlag: "meiying_life_refused_chiyue" }],
        ],
      ]
    ),
    talk(
      "meiying_life09",
      "No Illusions, Again",
      { afterTalk: "meiying_life08", restHours: 36 },
      "A year since the first night without illusions. Mei Ying celebrated it with none at all, and woke up still herself.",
      [
        [
          `*A single plain candle in the velvet chamber. Mei Ying sits on the bed in the same violet robe she wore the first night she seduced you with nothing up her sleeves.* “A year,” she says. “Since I let you see me sleep with my mouth open.” *She smiles, crooked.* “I've decided we're celebrating.”`,
          ["charm", `You still sleep with your mouth open.`, `You still sleep with your mouth open, by the way.`, `*She throws a pillow.* “Liar!” *Pause.* “...Really?” *Pause.* “Every night?” *She buries her face in the second pillow.* “Nine hundred years of elegance.”`, `A year of him seeing everything. Even that. And he stayed.`, { affection: 3 }],
          ["intimate", `A year. You were terrified. Are you still?`, `A year. You were terrified that night. Are you still?`, `*She thinks about it honestly.* “Less.” *She holds out her hand.* “Some nights I wake up and forget to put the mask back on until noon.” *Wondering:* “I've forgotten my own face is a weapon. That's never happened.”`, `A year of him and I've forgotten to be afraid. Some days. That's new.`, { affection: 3, trust: 2 }],
          ["villain", `What did you steal to celebrate?`, `What did you steal to celebrate, little fox?`, `*She produces, from her sleeve, a black pearl necklace.* “Completed the set.” *She drapes it around your neck.* “Ye Mo will know by morning. I've timed it.” *A wicked smile.* “Anniversaries should be memorable.”`, `He asked what I stole, not whether. He knows his fox.`, { awe: 1, affection: 2 }],
        ],
        [
          `*She lets the violet robe slip and stands in candlelight, as she did that first night: one tail, one scar. But she isn't trembling now.* “Look properly,” she says, and it isn't a question this time. “This is a year of you.”`,
          ["intimate", `It suits you. All of it.`, `It suits you, Mei. All of it.`, `*She laughs, low.* “It should. It's yours.” *She steps closer.* “The scar's yours. The tail's yours. The mouth I sleep with open.” *She touches your face.* “You own a lot of embarrassing things, darling.”`, `He looks at me like I'm the only real thing in the Abyss. I believe him now.`, { affection: 4 }],
          ["noble", `You're braver than you were.`, `You're braver than you were a year ago.`, `*She tilts her head.* “Braver.” *She considers it like a stolen jewel.* “...I asked a ghost on a walk. I found a kit in a cage. I said no to a monster, or yes.” *A slow smile.* “I suppose I am.”`, `Brave. A fox. He says it like it's obvious. Maybe it is now.`, { trust: 3, affection: 1 }],
          ["villain", `Nine tails would've been something to see.`, `I'll admit nine tails is something to see.`, `*Her smile goes slow and dangerous, and behind her eight new tails unfurl, silver-violet and real, filling the candlelit room.* “Nine,” she purrs. “All real. All yours. Every single one has an opinion about you.”`, `Nine tails, earned on Heaven's heroes. And every one wants him.`, { awe: 3, affection: 2 }, { req: { flag: "meiying_life_eats_destiny" } }],
          ["intimate", `One tail. Still my favourite.`, `One tail, Mei. Still my favourite one in the world.`, `*She laughs and curls it around your wrist.* “You'd say that if I had nine.” *She looks down at it.* “...I chose one. I'm still glad.” *Plain:* “Don't let me forget that.”`, `One tail. One choice. The best one. He reminds me every day.`, { affection: 3, trust: 2 }, { req: { flag: "meiying_life_refused_chiyue" } }],
        ],
        [
          `*She pushes you down onto the bed and curls over you, tail wrapping your waist, candlelight in her real eyes.* “No illusions tonight,” she whispers. “Again.” *A wicked, plain, happy smile.* “And this time I'll keep my eyes open the whole time. I want to see you see me.”`,
          ["intimate", `Eyes open, then. Both of us.`, `Eyes open, then. Both of us, the whole time.`, `*She laughs, soft and shaky.* “Both of us.” *She leans down, and doesn't close her eyes, and neither do you, and the candle burns all the way down.*`, `Eyes open. No masks. Nothing between. A year ago I'd have died of it. Tonight I'm living.`, { affection: 4, trust: 2 }, { fade: true }],
          ["villain", `I'll make you close them.`, `I'll make you close them anyway.`, `*Her laugh is pure challenge.* “Try it, little villain.” *She lasts longer than you expected. Not as long as she meant to.*`, `He won. I closed them. I'll never admit it. He'll know.`, { affection: 3, awe: 2 }, { fade: true }],
          ["charm", `Mouth open too?`, `Eyes open, mouth open, the full anniversary?`, `*She smacks your chest, laughing.* “Awful man!” *She kisses you anyway, and keeps laughing into it, and the laughing goes on a long time before it turns into something else.*`, `Laughing in bed. Nobody at court ever told me you could.`, { affection: 3 }, { fade: true }],
        ],
      ]
    ),
    talk(
      "meiying_life10",
      "The Stolen Book",
      { afterTalk: "meiying_life09", restHours: 48, minChapter: 13 },
      "Mei Ying stole her own book from the library beyond the sky. She has decided what to write in the blank pages at the end.",
      [
        [
          `*Back from the library beyond the sky, Mei Ying sits cross-legged on your bed with a thick leather book in her lap and an expression of pure triumph.* “I stole it.” *She pats it.* “My book. From the Scribe's own shelf. Under its nose. While you were monologuing.” *She preens.* “Greatest heist in history.”`,
          ["charm", `I was not monologuing.`, `I was not monologuing, Mei. I was negotiating.`, `*She snorts.* “You did a whole speech. With pauses.” *She opens the book.* “Very handsome pauses. Very useful for theft.”`, `He kept the Scribe talking while I robbed it. Partners. The best kind.`, { affection: 3 }],
          ["villain", `I know. I kept it talking on purpose.`, `I know. I kept it talking on purpose. You're welcome.`, `*Her eyes go wide.* “You KNEW.” *She stares at you, scandalised and adoring.* “You let me think I was clever.” *She throws the book at you; you catch it.* “You're the worst husband alive.”`, `He set up my heist without telling me. Unforgivable. I forgive him.`, { awe: 2, affection: 2 }],
          ["noble", `What does it say?`, `What does it say about you, Mei?`, `*Her triumph flickers.* “The usual.” *She turns pages.* “Seduced the hero. Betrayed the Empress. Died beautifully in his arms, regretting everything.” *She shuts it.* “In that order.”`, `He asked what it said. Not why I stole it. He knew why.`, { trust: 2 }],
          ["noble", `The pen's broken. It's just paper now.`, `The pen's broken, Mei. That's just paper now.`, `*She runs a hand over the cover.* “Just paper.” *A slow smile.* “Then it's the most valuable stolen paper in history.” *She hugs it.* “I'll keep it for my granddaughters. Proof we were written once.”`, `Paper. Only paper. And I'm free. All of us foxes, free.`, { trust: 3 }, { req: { flag: "ending_pen_broken" } }],
          ["villain", `I ate the Script. You stole the only copy.`, `I devoured the Script, little fox. That makes yours the only copy left.`, `*She gasps, delighted, and clutches it to her chest.* “The ONLY copy.” *She purrs.* “I'll charge admission.”`, `The last book of Heaven, in my sleeve. The greatest theft of all time just got greater.`, { awe: 2, affection: 2 }, { req: { flag: "ending_script_devoured" } }],
          ["charm", `I've the pen. You've the book. Partners.`, `I kept the pen, you stole the book. Partners in crime.`, `*Her grin is radiant.* “Partners.” *She holds the book out.* “Then fix it. Just mine. A little.” *Quieter:* “Not the ending. The middle. Where it says I regret everything.”`, `He has the pen. I have the book. Between us we own the world's whole story.`, { affection: 3, trust: 1 }, { req: { flag: "ending_pen_kept" } }],
        ],
        [
          `*She opens to the back. The last pages are blank: the Script ran out before her story did.* “Look.” *Plain voice.* “Empty. Forty pages. Heaven didn't know what I'd do.” *She looks at you.* “Neither do I. What do I want, darling liar? Not the fox. Me.”`,
          ["intimate", `To be loved without a mask. You are.`, `To be loved without a mask. You already are, Mei.`, `*She looks at the blank page a long time.* *Then she takes a brush and writes, in plain characters, no flourishes: “She was loved without a mask.”* *She stares at it.* “One line. It took nine hundred years.”`, `The first line I ever wrote about myself that's true. He handed it to me.`, { affection: 4, trust: 1 }],
          ["noble", `A warren full of foxes who've never seen a cage.`, `A warren full of young foxes who've never seen a cage.`, `*She smiles slowly.* “Never seen one.” *She writes it.* “And a grandmother who tells terrible stories.” *She looks up.* “That's me. That's what I want.”`, `Grandmother fox. Telling stories. Scaring the kits. I'd like that more than nine tails.`, { trust: 3, affection: 1 }, { req: { flag: "meiying_life_warren_rebuilt" } }],
          ["charm", `To steal one more thing. Something big.`, `To steal one more thing. Something enormous. The moon, perhaps.`, `*She laughs.* “The MOON.” *She writes it down with relish.* “‘She stole the moon. Nobody knows how.’” *She looks up, eyes gleaming.* “Help me. I'll need a very long speech from you.”`, `A heist for the ages. With him. Of course.`, { affection: 3 }],
          ["villain", `Power. Nine tails' worth, and more.`, `Power, Mei. Everything Heaven kept from your kind, and more.`, `*Her eyes go gold.* “More.” *She writes it, dark and sure.* “‘She took back everything, and then some.’” *She smiles, wicked.* “Grandmother would faint. Then she'd applaud.”`, `More. Always more. He never tells me to want less.`, { awe: 2, corruption: 2 }],
          ["intimate", `Walks. With a ghost. Every night.`, `Walks with a certain ghost. Every night, forever.`, `*She flushes violet to the ears.* *She writes it, very small, at the bottom of the page: “And she walked with Shu Yao, every night, and they were never cold.”* *She closes the book quickly.* “Don't read that one aloud.”`, `He wrote my ghost into my future. He's not even jealous. Gods, I love him.`, { affection: 3, trust: 2 }, { req: { flag: "meiying_life_courts_shuyao" } }],
          ["intimate", `Knocking on a ghost's door, finally.`, `Knocking on a certain ghost's door, finally, instead of waiting for her to knock on yours.`, `*Her ears go flat.* “She hasn't come.” *Small:* “I left it on the sill, like you said. She lights it back every night. Neither of us knocks.” *She writes, very small: “And she knocked.”* “There. Now I have to.”`, `I wrote it down. Now it's a promise. He knew it would be.`, { affection: 3, trust: 1 }, { req: { flag: "meiying_life_lantern_secret" } }],
          ["noble", `Letters from Hu Lian, wherever she wanders.`, `Letters from Hu Lian, from wherever she's wandered.`, `*She smiles, soft.* “She's in the Jade Metropolis. Selling illusions to merchants. Badly.” *She writes it down.* “‘And the kit wrote home, and was free, and never once came back to a cage.’”`, `Free. Writing home. That's better than a warren. Grandmother would understand.`, { trust: 3, affection: 1 }, { req: { flag: "meiying_life_kit_freed" } }],
        ],
        [
          `*She closes the stolen book and sets it on the shelf beside her grandmother's lantern.* “Forty pages.” *She curls into your lap, one tail around your waist.* “Promise me you'll be in all of them, darling liar. Every page. Even the boring ones.”`,
          ["intimate", `Every page. Especially the boring ones.`, `Every page, Mei. Especially the boring ones.`, `*She laughs, plain and happy.* “Especially.” *She tucks her head under your chin.* “I've never once had a boring page. I want so many.”`, `Boring pages with him. The most luxurious thing I've ever wanted.`, { affection: 4 }],
          ["charm", `Only if I get the last line.`, `Only if I get to write the last line.`, `*She narrows her eyes.* “What would it say?” *You whisper it.* *She goes quiet, then very pink, then hits you with a pillow.* “Not in the book! Never! ...Maybe in the book.”`, `He'd write something scandalous at the end. I'll let him. I'll frame it.`, { affection: 3 }],
          ["noble", `I'll be in them. You'll write them.`, `I'll be in them, Mei. But you'll be the one who writes them.`, `*She looks at the shelf, at the book, at you.* “Me.” *Slowly:* “Nobody's ever let me write my own story. Not Heaven, not Ye Mo, not grandmother.” *She kisses you.* “Then I'll write you very well.”`, `My pen. My pages. My villain in all of them. Finally, a story I'm not stealing.`, { trust: 3, affection: 2 }],
        ],
      ]
    ),
  ],
  // ===================================================================================
  // SHU YAO · Dao Partner — the ghost bride who chose her own wedding; whispering, archaic, quietly ferocious
  // New flags: shuyao_life_cooks (her first meal for you), shuyao_life_seeks_flesh / shuyao_life_stays_ghost
  // (warmer or as she is), shuyao_life_walks_with_mei (the fox), shuyao_life_hall_unwritten (keeper of the dead).
  // ===================================================================================
  shuyao: [
    talk(
      "shuyao_life01",
      "A Small Fear About Her Cooking",
      { minMilestones: 5, restHours: 24 },
      "Shu Yao cooked for you, four hundred years late. It was edible. She has decided that counts as a triumph.",
      [
        [
          `*You wake at dusk, which is morning now in your shared chambers, to the smell of something burning gently. Shu Yao stands at the brazier in her pale robes with a ladle, looking at a pot with deep suspicion.* “Good evening, husband.” *She doesn't turn.* “This one is making congee. She has not made congee in four hundred years. It is not going well.”`,
          ["charm", `It smells... ambitious.`, `It smells very ambitious, my dear.`, `*The faintest teacup laugh.* “Ambitious.” *She stirs.* “That is the kindest word anyone has used about this one's cooking. Her mother used 'tragic.'”`, `He is being kind about my congee. The letter worried about this exact moment. The letter was right to.`, { affection: 3 }],
          ["noble", `Let me help. We'll ruin it together.`, `Let me help. If we ruin it, we ruin it together.`, `*She hands you a ladle without a word and moves exactly one handspan aside.* *You stir; she adds salt; you both stare at it.* “Together,” she says after a while, very softly. “This one likes that word in a kitchen.”`, `He stood beside me at the brazier. That is all a kitchen is for, I think.`, { trust: 2, affection: 2 }],
          ["intimate", `You were afraid he wouldn't like your cooking.`, `In your letter, you were afraid he wouldn't like your cooking.`, `*The ladle stops.* *She turns, very slowly, and the lanterns in the room brighten a little.* “You remember the letter.” *Silence.* “...This one has been afraid of it for four hundred years. She decided to find out.”`, `He remembered the small fear. Not the death. The congee. I could weep.`, { affection: 4, trust: 1 }, { req: { flag: "shuyao_letter_read" } }],
        ],
        [
          `*She serves it in two bowls, sets them on the low table, and kneels across from you with her hands folded, waiting for your verdict with the stillness of a woman facing an executioner.* “Eat, if it please you.” *A pause.* “She has... also poured one for herself. She is not certain why.”`,
          ["noble", `It's good. Truly. Taste yours.`, `It's good, Shu Yao. Truly. Taste yours.`, `*She looks at her bowl as if it might bite.* *She lifts a spoon, very carefully, and tastes.* *Then she goes perfectly still.* “...Salt,” she whispers. “This one tasted salt.”`, `I tasted something. For the first time since the rain. Salt. Just salt.`, { trust: 2, affection: 3 }],
          ["charm", `It's dreadful. I'm having seconds.`, `It's dreadful. I'm having seconds.`, `*Her dry, quiet laugh, the one people miss.* “Dreadful and seconds.” *She lifts her own spoon and tastes, and her eyes widen.* “...It IS dreadful.” *Wondering:* “This one can tell it is dreadful.”`, `I can taste that it's dreadful. Mother was right about my cooking. I could kiss her for it.`, { affection: 3 }],
          ["intimate", `Feed me the first spoon.`, `Feed me the first spoonful yourself.`, `*She hesitates, then does, cool fingers steady on the spoon.* *You eat; she watches your face; then, without thinking, she tastes from the same spoon.* *She freezes.* “Warm,” she says. “It is warm.”`, `Warm. In my mouth. I had forgotten that food was warm.`, { affection: 3, trust: 1 }],
        ],
        [
          `*She sits with both hands around her bowl, though a ghost shouldn't need the warmth.* “This one has not tasted anything since she died. And tonight, salt. And warm.” *She asks it of the bowl, not of you.* “Is it you? Your Dao? Being your partner?” *She looks up.* “What is happening to her?”`,
          ["noble", `Our bond. You're borrowing my warmth.`, `I think it's our bond. You're borrowing a little of my warmth.`, `*She looks at her hands.* “Borrowing.” *A tiny, dry smile.* “This one has been a very good borrower, it seems.” *She sets the bowl down.* “She will cook again tomorrow. Worse, probably. She wants to taste it.”`, `Borrowed warmth. Then I'll cook every night until I owe him a lifetime.`, { trust: 3, affection: 1 }, { setFlag: "shuyao_life_cooks" }],
          ["intimate", `You're coming home. Slowly.`, `You're coming home, Shu Yao. Slowly. From wherever you've been.`, `*Her eyes fill, which ghosts can do, it seems, when they want to.* “Home.” *She reaches across the table and touches your hand, and her fingers are cool but not cold.* “Slowly is good. This one startles.”`, `Home. I didn't know I'd been away. I had been. Four hundred years.`, { affection: 4 }, { setFlag: "shuyao_life_cooks" }],
          ["charm", `I don't know. But you're cooking every night.`, `I don't know. But you're cooking every night until we find out.`, `*The teacup laugh.* “Every night.” *She considers the pot.* “Lady Yao Ling has very lively herbs. This one will borrow some.” *A pause.* “She will be very polite about it.”`, `Cooking lessons from the little fairy. I'll be polite. She'll be bright. We'll both survive.`, { affection: 3 }, { setFlag: "shuyao_life_cooks" }],
        ],
      ]
    ),
    talk(
      "shuyao_life02",
      "Slightly Warmer",
      { afterTalk: "shuyao_life01", restHours: 36 },
      "Shu Yao is growing warmer. Whether she wants to keep walking that road, all the way back to flesh, is a choice she has made.",
      [
        [
          `*She finds you in the Spirit Kitchen garden at moonrise and holds out her hand, palm up, formally.* “Touch, if it please you.” *You do. Her palm is cool, but under the coolness there is something faint and steady, like the memory of a pulse.* “Three weeks ago this one was cold as river stone.” *Quietly:* “She is frightened.”`,
          ["noble", `Frightened of what, exactly?`, `What are you frightened of, exactly? Tell me.`, `*She thinks, the way she always does, before answering.* “Of wanting it.” *She looks at her hand in yours.* “Ghosts do not want. That is the only mercy of being one.”`, `He asked the precise question. I gave the precise answer. It hurt less than I feared.`, { trust: 3 }],
          ["intimate", `I can feel you. That's all I know.`, `I can feel you, Shu Yao. That's all I know, and it's enough.`, `*She closes her fingers around yours.* “Enough.” *Her voice is the softest it has ever been.* “This one is not used to enough. She has been used to waiting.”`, `Enough. He says it like a full bowl. Maybe it is.`, { affection: 3 }],
          ["charm", `You're warmer than Leng Shuang, at least.`, `You're already warmer than the Snow Queen, if that helps.`, `*The dry, quiet laugh.* “That is not a high wall to climb.” *But she doesn't let go of your hand.*`, `He makes my fear small enough to carry. With jokes about queens.`, { affection: 2 }],
        ],
        [
          `*She walks with you between the herb beds, her feet leaving the faintest prints in the dew, which they never used to.* “If this one keeps borrowing, Lady Yao Ling says, she may... return. Flesh. A heartbeat. Aging.” *She stops.* “Or she may stop borrowing, and stay as she is. A ghost who tastes congee.” *She looks at you.* “You have read many fates. Which is... kinder?”`,
          ["noble", `It's not mine to say. But I'll walk either road.`, `It's not mine to choose for you. But I'll walk whichever road you take.`, `*She inclines her head, formally, but her fingers tighten on yours.* “Either road.” *She resumes walking.* “Then this one will think on it. Slowly. She has learned that slowly is permitted.”`, `He gives me the choice. Like the wedding. Every choice he has ever given back to me.`, { trust: 3, affection: 1 }],
          ["villain", `Live. Death already had you once. Take it back.`, `Live. Death had you once, Shu Yao. Take yourself back from it.`, `*Her eyes go very dark and very bright.* “Take it back.” *The lanterns along the path flare.* “From death. From Heaven. From the groom who never came.” *A quiet, fierce smile.* “Yes. This one would like to take something back.”`, `Take it back. He makes even my resurrection sound like revenge. It is, a little.`, { awe: 2, affection: 2 }],
          ["intimate", `I love the ghost. I'd love the woman.`, `I love you as a ghost. I'd love you as a woman. Either way, you.`, `*She stops walking entirely.* “Either way.” *She looks at her own faint footprints in the dew.* “...Then the choice is only about this one. Not about keeping you.” *A breath she doesn't need.* “That makes it lighter.”`, `He takes himself out of the scale. So I can weigh only me. Kind man.`, { affection: 4 }],
        ],
        [
          `*At the end of the garden path she stops beneath a lantern and turns to face you, very straight, very formal.* “This one has decided.” *She holds out both hands.* “Will you hear her, husband?”`,
          ["intimate", `“I'd like to grow old.” Say it.`, `Say it, then. I'm listening.`, `*She takes a breath.* “This one would like to be warm. All the way. And to grow old, slowly, with you, and complain about her knees.” *A tiny, terrified smile.* “She would like to complain about her knees.”`, `Knees. I want knees that ache. I have never wanted anything so ordinary.`, { affection: 4, trust: 1 }, { setFlag: "shuyao_life_seeks_flesh" }],
          ["noble", `Whatever you've chosen, I'm with you.`, `Whatever you've chosen, Shu Yao, I'm with you.`, `*She nods once.* “Then this one will stay as she is.” *Gently:* “A ghost who tastes salt. Who keeps the lanterns. Who does not age while the dead she tends are waiting.” *She squeezes your hands.* “Someone must remember them. She is very good at it.”`, `I chose to stay a ghost. For them. He didn't argue. He never argues with a vow.`, { trust: 3, affection: 2 }, { setFlag: "shuyao_life_stays_ghost" }],
          ["charm", `Tell me it involves more congee.`, `Tell me it involves more of your dreadful congee.`, `*The teacup laugh.* “It involves a great deal more congee.” *She lifts her chin.* “This one would like to be warm, and to taste everything, and to grow old enough that her cooking improves.” *Pause.* “That may take a while.”`, `I chose to live. He made me laugh while I said it. That's how I'll remember choosing.`, { affection: 3 }, { setFlag: "shuyao_life_seeks_flesh" }],
        ],
      ]
    ),
    talk(
      "shuyao_life03",
      "The Fox's Lantern, Answered",
      { afterTalk: "shuyao_life02", restHours: 36 },
      "Shu Yao has made her move toward the fox who lit her door for four hundred years. She told you first, because she always asks first.",
      [
        [
          `*She comes to you at the second bell with a fox-fire lantern in her hands, the four-hundred-and-somethingth one, and sets it on your desk.* “This one would like to discuss Lady Mei Ying.” *She folds her hands.* “Formally. Because she is dear to you. And this one is your partner. And she is... something to this one.”`,
          ["noble", `Then discuss it. I'm listening.`, `Then let's discuss it formally. I'm listening.`, `*She inclines her head.* “Thank you.” *She looks at the lantern.* “Four hundred years. This one has kept every one. In a room. She thought keeping them was the brave part.” *Dry:* “She has since learned that the brave part is everything after the room.”`, `He lets me be formal. It is the only way I can say anything that frightens me.`, { trust: 3 }],
          ["charm", `She's something to you? Say it, Yao.`, `“Something”? Say it properly, Shu Yao.`, `*She goes perfectly still, and the lantern on your desk flickers.* “...This one is in love with the fox.” *Whisper:* “She has been for a long time. It is very inconvenient.”`, `He made me say it. Out loud. Inconvenient. The understatement of four centuries.`, { affection: 3 }],
          ["noble", `She asked you on a walk. You went.`, `She asked you on a walk, I hear. You went.`, `*A faint flush, which ghosts should not manage.* “She asked plainly. No illusion.” *She smooths her sleeve.* “We walked until the third bell. She talked. This one listened. Then this one talked, and she...” *She stops.* “She listened. The fox. Listened.”`, `She listened to me. Nine hundred years old and she listened like a girl.`, { trust: 2, affection: 2 }, { req: { flag: "meiying_life_courts_shuyao" } }],
          ["intimate", `She's still leaving lanterns. Waiting for you.`, `She's still leaving lanterns on your sill, Yao. She's waiting for you to come to her.`, `*She looks at the lantern on your desk.* “Waiting.” *Very dry:* “This one is an expert on waiting. She did not think the fox would learn it from her.” *A breath.* “Perhaps it is this one's turn to knock.”`, `The fox is waiting for me. Four hundred years she lit the way. My turn.`, { affection: 3, trust: 1 }, { req: { flag: "meiying_life_lantern_secret" } }],
        ],
        [
          `*She sits across from you, very straight.* “This one does not know the custom. In her day a wife did not court another woman. In the Abyss, everyone courts everyone and it is very tiring.” *She looks at you.* “She is close to you. And you are this one's husband. Is there a... rite? Does this one ask your permission?”`,
          ["noble", `You never need permission to love.`, `You never need my permission to love someone, Shu Yao.`, `*She looks at you as she looks at a lantern she is not sure she has lit.* “Never.” *She nods slowly.* “Then this one will not ask permission. She will ask your blessing, which is different.” *A small bow.* “May she have it?”`, `Not permission. Blessing. He gave it before I finished the bow.`, { trust: 3, affection: 1 }],
          ["charm", `Rite one: steal her earrings. She'll understand.`, `The Abyss rite, I believe, is to steal her earrings. She'll understand.`, `*The teacup laugh, louder than usual.* “Steal the Empress's earrings from the fox who stole them.” *She considers it seriously.* “...It would be very romantic, in the Abyss.”`, `A heist as a love letter. He knows the fox better than she knows herself.`, { affection: 3 }],
          ["villain", `You're both mine. Courting each other is a gift to me.`, `You're both mine. You courting each other is a gift to me.`, `*She tilts her head.* “A gift.” *A very dry, very small smile.* “This one will tell the fox that the Sovereign considers their courtship tribute.” *Pause.* “She will be insufferable about it.”`, `He is possessive of us both. It does not feel like a cage. It feels like a lantern hall.`, { affection: 2, awe: 1 }],
        ],
        [
          `*She rises and takes the fox-fire lantern from your desk.* “Tonight this one will carry this back to the fox's door. Lit.” *She hesitates.* “And say something. She has drafted forty things. All of them are dull.” *She looks at you.* “Which, husband?”`,
          ["intimate", `“I kept every one.” Then show her the room.`, `Tell her “I kept every one.” Then show her the room.`, `*Her hands tighten on the lantern.* “The room.” *A long breath she doesn't need.* “Four hundred lanterns.” *She nods.* “Yes. She may have stood in it before. She has never stood in it with this one and been told why.” *She goes, and doesn't come back until dawn.*`, `I stood in the room with her and told her why. She cried for an hour. Then she counted them. All of them.`, { affection: 3, trust: 2 }, { setFlag: "shuyao_life_walks_with_mei" }],
          ["noble", `“Walk with me.” Simple, like she asked you.`, `“Walk with me.” Simply, the way she asked you.`, `*She nods once, satisfied.* “Simple.” *At the fox's door she says it, and Mei Ying stares at her, and then at the lantern, and then takes her arm without a single word or illusion.* *They walk until moonset.*`, `Walk with me. Three words. The fox took my arm. I will remember this when the stars go out.`, { trust: 3, affection: 1 }, { setFlag: "shuyao_life_walks_with_mei" }],
          ["charm", `“Your lanterns smoke. Let me show you how.”`, `“Your lanterns smoke. Let me show you how to trim the wick.”`, `*The teacup laugh.* “A lesson.” *She considers.* “The fox will be offended. Then she will invite this one in to prove she can trim a wick.” *A tiny, wicked smile.* “This one will not let her prove it quickly.”`, `Lantern-keeping lessons for the fox. I may be wickeder than I thought.`, { affection: 3 }, { setFlag: "shuyao_life_walks_with_mei" }],
        ],
      ]
    ),
    talk(
      "shuyao_life04",
      "Three Thousand, One Hundred",
      { afterTalk: "shuyao_life03", restHours: 48, minChapter: 9 },
      "The Upper Tribunal's Correction Ledger came down from the clouds. Shu Yao has decided what the lantern hall owes the names in it.",
      [
        [
          `*After the Citadel, Shu Yao sits in the lantern hall surrounded by stacks of paper: copies of the Correction Ledger, three thousand one hundred names marked black by the Tribunal over ten thousand years.* *Qing Mo sits beside her with a brush, both of them very quiet.* “Each one was erased,” Shu Yao says. “Like the souls in this one's lantern. Like the light in the hall that bows to you.”`,
          ["noble", `Then we light them. Every one.`, `Then we light a lantern for every one.`, `*She looks at the stacks.* “Three thousand one hundred.” *A small nod.* “It will take a season. This one has seasons.” *She hands you a brush.* “Will you paint with us?”`, `He will paint names with me. With the Chronicler. Three of us remembering. That is a choir.`, { trust: 3, righteous: 2 }],
          ["intimate", `You look tired. Even for a ghost.`, `You look tired, Shu Yao. Even for a ghost.`, `*The faintest teacup laugh.* “Even for a ghost.” *She sets down her brush.* “Every name is a person who waited for something that never came. This one knows that weight.” *She leans, very lightly, against your shoulder.* “Hold her up a moment.”`, `He saw I was tired. Ghosts are not supposed to be tired. I am. He held me up.`, { affection: 3, trust: 1 }],
          ["villain", `Every name is a charge against Heaven.`, `Every name in that ledger is a charge against Heaven.`, `*Qing Mo looks up.* *Shu Yao stops moving, and the nearest lanterns dim.* “A charge.” *Quietly:* “Lord Yan Luo is drafting such a list, this one hears.” *She picks up a page.* “She will send him copies.”`, `Evidence. Every soul, evidence. The headsman will want them all.`, { awe: 2 }],
        ],
        [
          `*Qing Mo sets down her brush.* “The Annals can record them all, but the Annals are read by scholars.” *She looks at Shu Yao.* “Your lanterns are seen by the dead.” *Shu Yao turns to you.* “Which is the better memory, husband? Ink, or light?”`,
          ["noble", `Both. Light for the dead, ink for the living.`, `Both. Light for the dead, ink for the living.`, `*The two women look at each other.* *Qing Mo, dry:* “Strictly speaking, that's a compromise.” *Shu Yao, drier:* “Strictly speaking, it is correct.” *They go back to work side by side.*`, `Ink and light. The Chronicler and the ghost. He makes us a pair. We are.`, { trust: 3 }],
          ["charm", `Light. Ink smudges. Ask Yan Ming.`, `Light. Ink smudges. Ask Yan Ming.`, `*Qing Mo glares.* *Shu Yao makes a sound that might be the beginning of a giggle, smothered instantly.* “That was not fair to Lady Qing Mo.” *She is, very faintly, shaking with laughter.*`, `He made the Chronicler glare and me laugh in the same breath. Over three thousand dead. Somehow it is right.`, { affection: 3 }],
          ["intimate", `Whatever you choose. You know the dead best.`, `Whatever you choose, Shu Yao. You know the dead best.`, `*She dips her brush and lets the bead of ink fall back into the stone before she answers.* “The dead want to be called by name.” *She dips her brush.* “Ink, then light. First the name, then the lantern.” *She looks at you.* “Thank you for trusting this one with them.”`, `He trusts me with the dead. Nobody ever trusted a ghost with anything.`, { trust: 2, affection: 2 }],
          ["noble", `Shen Yi published the ledger. Write to her too.`, `Shen Yi published the ledger so no one could deny it. Write to her too.`, `*Shu Yao nods slowly.* “The sword fairy.” *She considers.* “She will want to know where each lantern hangs. She is very thorough about guilt.” *A faint smile.* “This one will send her a map.”`, `The fairy who published the dead and the ghost who lights them. We should take tea.`, { trust: 3, righteous: 1 }, { req: { flag: "shenyi_ledger_published" } }],
        ],
        [
          `*Midnight. The first hundred lanterns hang painted along the hall's north wall, their names glowing silver.* *Shu Yao stands beneath them, hands folded.* “One of them is a child. Six years old. Marked black so that a hero could weep for her.” *She doesn't move.* “This one would like to hold something, husband.”`,
          ["intimate", `Hold me.`, `Hold me, then.`, `*She does, very carefully, as if you might break, as she always does.* *She doesn't cry. She just holds on, and the hundred lanterns burn steady above you both until dawn.*`, `I held him under a hundred names. He did not let go first. He never does.`, { affection: 4, trust: 1 }],
          ["noble", `Hold the child's lantern. Name her aloud.`, `Take down the child's lantern. Hold it, and say her name aloud.`, `*She lifts it down.* “Ah Rou.” *The lantern blazes silver-white, brighter than the others.* *Shu Yao holds it to her chest.* “Ah Rou. This one remembers you. She is very sorry it took so long.”`, `Ah Rou. One name. Said aloud. It is enough. It has to be.`, { trust: 3, righteous: 1 }],
          ["villain", `Hold her rage. Let the child's lantern burn red.`, `Hold her rage for her, Shu Yao. Let the child's lantern burn red.`, `*Shu Yao looks at the lantern until the ink of the name has dried.* *Then she touches it, and the silver light deepens to a slow, furious crimson.* “Red.” *Her voice is very quiet.* “Until Heaven answers for her. Then silver again.”`, `A red lantern in a silver hall. The dead will understand. The sky should be afraid.`, { awe: 3, corruption: 2 }],
        ],
      ]
    ),
    talk(
      "shuyao_life05",
      "Lanterns Dimmed",
      { afterTalk: "shuyao_life04", restHours: 36 },
      "The lanterns dimmed themselves again. Shu Yao has decided she no longer needs to ask first, though she did anyway.",
      [
        [
          `*The second bell. She comes to your chamber the way she did that first night, without her veil, hair loose, a silver bell at her wrist. But she isn't trembling now.* “This one has a request.” *A pause, and something very close to mischief.* “It is the same request. She would like to make it again.”`,
          ["intimate", `You never need to ask.`, `You never need to ask, Shu Yao.`, `*She tilts her head.* “This one knows.” *She steps closer.* “She asks because she likes the answer. Say it, if it please you.”`, `He says I need not ask. I ask anyway. The yes is the best part.`, { affection: 3 }],
          ["charm", `Same request? Be more specific.`, `The same request? I may need you to be more specific.`, `*The teacup laugh, very soft.* “More specific.” *She crosses the room and sits on the edge of your bed.* “This one would like to be warm. Slowly. In detail.” *Very dry:* “Is that specific enough, husband?”`, `I said “in detail.” Out loud. Four hundred years of courtesy, gone in one sentence.`, { affection: 3 }],
          ["noble", `You're warmer than last time. I can tell.`, `You're warmer than that first night. I can tell from here.`, `*She looks at her hands.* “Warmer.” *She smiles, small and real.* “It is because of you. Every night, a little.” *She holds out her hand.* “This one would like to give some back.”`, `He notices my warmth like a gardener notices buds. I will give him all of it.`, { trust: 2, affection: 2 }],
        ],
        [
          `*She unties her pale robe herself this time, slowly, without asking for help, though her fingers are still careful, as if she's unwrapping something fragile.* “This one has decided she likes being looked at.” *She lets it fall.* “By you. Only. Look, husband.”`,
          ["intimate", `I'm looking. You're beautiful.`, `I'm looking. You're beautiful, Shu Yao.`, `*A faint silver flush spreads from her collarbone.* “Beautiful.” *She tests the word.* “In her day it was said of brides. She was a bride. She did not believe it then.” *Quiet:* “She believes it now.”`, `He says beautiful and the lanterns brighten. They are on his side. Traitors.`, { affection: 4 }],
          ["noble", `You're not trembling.`, `You're not trembling this time.`, `*She considers.* “No.” *She steps toward you.* “This one has learned that you will wait. So she does not need to tremble.” *A small smile.* “She may tremble later. For other reasons.”`, `I do not tremble from fear any more. Only from him.`, { trust: 3, affection: 1 }],
          ["villain", `Come here. I'm done waiting.`, `Come here, Shu Yao. I'm done waiting.`, `*Her eyes widen, and then something quietly fierce wakes in them.* “Done waiting.” *She crosses the room in two steps.* “Good. So is this one.”`, `He was done waiting. So was I. The ghost bride, done waiting. Imagine.`, { affection: 3, awe: 1 }],
        ],
        [
          `*Around the room, one by one, without anyone touching them, the lanterns begin to dim themselves.* *She lies back among the cushions, dark hair spread, and reaches for you with both hands, and her fingers are almost warm.* “The lanterns are being discreet,” she whispers. “This one would like you not to be.”`,
          ["intimate", `Then I won't be.`, `Then I won't be discreet at all.`, `*Her laugh is a breath against your throat.* *The last lantern goes out on its own, very politely, and in the dark she is warmer than she has ever been.*`, `In the dark I was warm. Truly warm. All the way through.`, { affection: 4, trust: 1 }, { fade: true }],
          ["charm", `Tell me if I startle you.`, `Tell me if I startle you. You said ghosts startle.`, `*She pulls you down.* “This one will tell you,” she whispers, “in great detail.” *She does. She keeps her word. She always does.*`, `I told him everything. Every startle. He learned them all.`, { affection: 3, trust: 2 }, { fade: true }],
          ["noble", `Slowly. We have time now.`, `Slowly. We have all the time there is.`, `*She smiles up at you, unafraid.* “All the time.” *She draws you down into the dark and the cushions and the cool and the warm.* “This one has been waiting for that sentence since the night of the eclipse.”`, `All the time. Not until dawn. All. He gave me all of it.`, { affection: 3, trust: 2 }, { fade: true }],
        ],
      ]
    ),
    talk(
      "shuyao_life06",
      "The Line Heaven Wrote for Her",
      { afterTalk: "shuyao_life05", restHours: 48, minChapter: 11 },
      "Shu Yao has learned why she died waiting. She has decided what she thinks of the reason, and it isn't forgiveness.",
      [
        [
          `*After the Starfall Court, Shu Yao comes back with a single folded page in Xing Lan's small, star-shaped hand. She sits on the lantern hall steps and doesn't open it.* “The Saintess found this one's line. In an old draft.” *Very quietly:* “She asked if this one wished to read it. This one said she would read it with her husband.”`,
          ["noble", `Then let's read it together.`, `Then let's read it together, here, on the steps.`, `*She unfolds it with steady fingers.* *In Xing Lan's hand, copied from Heaven's draft: “The bride waits; she dies; her groom, stricken, finds the will to rise. Her grief is his first treasure.”* *Shu Yao reads it twice.* “Treasure,” she says. “This one was a treasure.”`, `A treasure for a hero. A stone in his shoe to make him walk faster. That is all I was to Heaven.`, { trust: 3 }],
          ["intimate", `You don't have to read it at all.`, `You don't have to read it at all, Yao. You could burn it.`, `*She turns it in her fingers until the fold has gone soft.* “This one has waited four hundred years to know why.” *She unfolds it.* “She would rather know, and burn it after.” *She reads, and holds perfectly still.*`, `He offered me not knowing. I chose knowing. He held my hand while I did.`, { affection: 3, trust: 1 }],
          ["villain", `Read it. Then we'll make Heaven regret it.`, `Read it. Then we decide how Heaven regrets it.`, `*Her eyes go dark.* *She reads.* *The lanterns behind her flicker, one row at a time, all the way down the hall.* “Her grief is his first treasure,” she says. Perfectly calm. Perfectly still. “Yes. Let us discuss regret.”`, `My death was a tool. My husband wants Heaven to pay. So do I. I did not know I could want that.`, { awe: 2, corruption: 1 }],
        ],
        [
          `*She folds the page into a small, precise square.* “Wei Chenzhou did not choose to leave this one. Heaven called him.” *She looks at her hands.* “Four hundred years this one blamed him. A little. Quietly.” *The quiet stretches.* “Was this one wrong?”`,
          ["noble", `You weren't wrong to grieve. He wasn't free.`, `You weren't wrong to grieve. But he wasn't free either.`, `*She nods slowly.* “Neither of us was free.” *She looks at the brightest lantern in the hall, the one that refused.* “Two people in a story. Only one of them knew.” *Quiet:* “Neither. Neither of us knew.”`, `Neither of us chose. That is worse, and easier, at the same time.`, { trust: 3, righteous: 1 }],
          ["villain", `He could have refused. I did.`, `He could have refused, Yao. I did, once.`, `*She goes very quiet.* “Refused.” *She looks at you.* “You refused, and it cost you everything. Your sect. Your name.” *Softly:* “He did not refuse. Perhaps he could not.” *Pause.* “Perhaps he did not try. This one will never know.”`, `He refused. Wei did not. That is the whole difference between a groom and a husband.`, { awe: 2, affection: 1 }],
          ["intimate", `You're allowed to stop blaming anyone.`, `You're allowed to stop blaming anyone now, Shu Yao. Even yourself.`, `*Her breath catches.* “Herself.” *She looks at you, startled.* “This one did not say she blamed herself.” *Long pause.* “...She did not need to say it, did she.”`, `I blamed myself for being worth so little that he left. He saw it. I never told anyone.`, { affection: 4 }],
          ["noble", `You read his Echo's end. Did it help?`, `You saw his Echo crumble in wedding red. Did it help?`, `*She thinks about it with characteristic precision.* “It ended something.” *She smooths the folded page.* “This ends something else. That was his ending. This is mine.” *A breath.* “This one prefers hers.”`, `His story ended at the Echo. Mine ends here, on the steps, with my husband. Better ending.`, { trust: 3 }, { req: { flag: "shuyao_letter_sealed" } }],
        ],
        [
          `*She holds the folded page over the nearest lantern's flame.* “This one would like to answer it.” *She doesn't burn it yet.* “Heaven wrote that her grief was a treasure. What should she write back?”`,
          ["intimate", `“This one was loved. That was the treasure.”`, `Write back: “This one was loved. That was the only treasure.”`, `*She takes a brush and writes it on the back of Heaven's line, in her old-fashioned, careful hand.* *Then she burns it, and the ash glows silver as it falls.* “Loved,” she says. “In the present tense, now.”`, `Loved. Present tense. Heaven can read that in the ash.`, { affection: 4, trust: 1 }],
          ["villain", `“Your treasure is in my lantern hall. Come and get it.”`, `Write: “Your treasure keeps the dead you erased. Come and collect.”`, `*The faintest, coldest smile.* *She writes it, every stroke exact, and burns it, and the ash glows red.* “Let Heaven come,” she says. “The dead have been waiting a long time to meet it.”`, `A challenge to the sky, in a bride's hand. Mother taught me those strokes for shop signs. She would have checked every one.`, { awe: 3, corruption: 2 }],
          ["noble", `Nothing. Let it burn unanswered.`, `Nothing at all. Let it burn unanswered. It doesn't deserve a reply.`, `*She considers that.* “No reply.” *She lets the flame take it.* “This one has always answered every letter.” *A tiny, dry smile.* “This is the first she has refused. It feels... very good.”`, `My first unanswered letter. He taught me refusing. He is very good at it.`, { trust: 3, affection: 1 }],
        ],
      ]
    ),
    talk(
      "shuyao_life07",
      "The Lanterns Went Out",
      { afterTalk: "shuyao_life06", restHours: 48 },
      "You walked into danger without telling her, and every lantern in the hall went out. Shu Yao has relit them, one at a time, and explained why.",
      [
        [
          `*You return from a night raid on a Correction cult in the provinces, bloodied and late, having told no one but Ling Xiao. The lantern hall is completely dark.* *Shu Yao sits on the steps in the dark, perfectly still. Not a single light.* “Good evening, husband.” *Her voice is soft and terrible.* “This one was not informed.”`,
          ["noble", `I didn't want you to worry.`, `I didn't want you to worry, Yao.`, `*Silence.* “Worry.” *Her stillness doesn't change.* “This one waited in her wedding veil for a man who did not say where he had gone. She died of it.” *Very quietly:* “You did not want her to worry.”`, `He did the one thing. The one thing. He did not know. That makes it worse.`, { trust: 2, affection: -2 }],
          ["intimate", `I'm sorry. I should have told you.`, `I'm sorry, Shu Yao. I should have told you.`, `*The faintest flicker in one lantern, far down the hall, then dark again.* “Yes,” she says. “You should have.” *She doesn't move.* “This one is not finished being angry. Sit down. She will tell you when she is.”`, `He apologised at once. I am still angry. Both are true. I am allowed both.`, { affection: 1, trust: 2 }],
          ["villain", `I'm alive. I came back. That's what matters.`, `I'm alive, and I came back. That's what matters.`, `*The darkness seems to get darker.* “Is it.” *Not a question.* “This one has been dead. She knows what matters.” *She stands.* “It matters that she was not told.”`, `He thinks coming back is enough. Wei did not come back. Coming back is not the point.`, { awe: 1, affection: -2 }],
        ],
        [
          `*She sits in the dark beside you, not touching.* “When this one is truly angry, the lanterns go out. You know this.” *A pause.* “Do you know why?” *She doesn't wait.* “Because a ghost has nothing else to put out. No fire in the chest. No heartbeat to quicken. Only the lights.”`,
          ["intimate", `Then I'll learn to read them. Every one.`, `Then I'll learn to read them. Every lantern, every flicker.`, `*She turns her head, just slightly.* “Every flicker.” *A long silence.* “...That is a very great deal of lanterns.” *The smallest light kindles somewhere near the door.*`, `He will learn the lanterns. He means it. He reads everything else; he will read this.`, { affection: 3, trust: 1 }],
          ["noble", `Next time you'll know. Before I leave.`, `From now on, you'll know before I leave. Always. A note, a word, anything.`, `*She considers this with legal precision.* “Before.” *She nods once.* “Where. When. When you expect to return.” *A pause.* “And if you will be late, a second note.” *The light by the door grows.*`, `Terms. He gave terms. I can live with terms. I can live.`, { trust: 3 }],
          ["charm", `Leave me a lantern. I'll carry it every raid.`, `Give me a lantern to carry. Then you'll always know where I am.`, `*Silence.* *Then, very faintly, the teacup laugh.* “A Sovereign carrying a paper lantern into battle.” *Another light kindles.* “...It would have to be a very small lantern.”`, `A lantern on his belt. My light, wherever he goes. I would like that more than I can say.`, { affection: 3 }],
          ["intimate", `You cooked tonight. It went cold. I'm sorry.`, `You cooked tonight, didn't you. And it went cold. I'm sorry.`, `*She goes quiet in a different way.* “...Congee.” *A breath.* “With Lady Yao Ling's herbs. This one tasted it. It was good, for once.” *Very small:* “It was good, and you were not here to eat it.”`, `It is not the danger. It is the cold congee. He understands that. Of course he does.`, { affection: 3, trust: 2 }, { req: { flag: "shuyao_life_cooks" } }],
        ],
        [
          `*The light by the door is steady now. She stands and walks to it, and with a touch she lights the next lantern, and the next.* “This one is finished being angry.” *She looks back at you.* “She is not finished being frightened. Help her light the rest, husband. One at a time.”`,
          ["noble", `One at a time. All night if needed.`, `One at a time. All night, if that's what it takes.`, `*It takes most of the night.* *By dawn the hall is silver again, every lantern lit by both your hands, and she is leaning against you on the steps, not asleep, because ghosts don't, but resting.*`, `Every lantern, both our hands. The hall has never been brighter.`, { trust: 3, affection: 2 }],
          ["intimate", `Then come to bed after. Let me make it up.`, `Light them, and then come to bed. Let me make it up to you.`, `*She lights the last one and turns.* “Make it up.” *A faint, very dry smile.* “This one will be very strict about the terms of the apology.” *She takes your hand.* “Very thorough.”`, `He will make it up. I will make him take a very long time about it.`, { affection: 4 }, { fade: true }],
          ["charm", `Then reheat the congee. I'm starving.`, `Then let's reheat the congee. I'm starving, and I want to taste it.`, `*She stares at you.* *Then the whole hall flares silver at once, every lantern, and she laughs out loud, not the teacup laugh but the whole of it, and has to sit down.* “Reheat it,” she gasps. “Yes. Yes. Come.”`, `I laughed. Out loud. The whole hall lit. Over congee. I am ridiculous. I am alive.`, { affection: 3, trust: 2 }],
        ],
      ]
    ),
    talk(
      "shuyao_life08",
      "The Hall of the Unwritten",
      { afterTalk: "shuyao_life07", restHours: 48, minChapter: 12 },
      "After the Echo war, Shu Yao has asked for something that will outlast her: a hall for every soul Heaven wrote out.",
      [
        [
          `*After the Echo tide, the dead are everywhere: Heaven's resurrected heroes crumbled to ash, and beneath them the older dead they were built on, the people the Script erased to make each hero rise.* *Shu Yao walks the battlefield at dusk with a lantern, and the faint souls gather behind her like ducklings.* “They are lost,” she says. “They do not know where to go.”`,
          ["noble", `Then we give them somewhere.`, `Then we give them somewhere to go.`, `*She turns, the souls drifting around her.* “Somewhere.” *She considers the ashen field.* “The lantern hall is full. This one would need... another.” *She looks at you, hesitant.* “A larger one.”`, `Somewhere. He always says it like a plan, not a hope.`, { trust: 3 }],
          ["villain", `Gather them. They're an army of witnesses.`, `Gather them. They're an army of witnesses against Heaven.`, `*Her eyes darken.* “Witnesses.” *The souls behind her seem to straighten, faintly.* “They would like that, this one thinks. To testify.” *She lifts the lantern.* “Very well.”`, `An army of the erased. Witnesses for the headsman's trial. The dead want justice too.`, { awe: 2 }],
          ["intimate", `You look like you belong out here.`, `You look like you belong out here, Yao. Leading them.`, `*She looks back at the souls following her.* “Belong.” *A small, surprised breath.* “This one has never belonged anywhere. Not the Abyss. Not her own wedding.” *Softly:* “Perhaps here. With the lost.”`, `He sees where I belong before I do. The lost. Of course. I was one.`, { affection: 3 }],
        ],
        [
          `*She sits on a fallen Echo's broken shield, the souls settling around her like snow.* “The lantern souls from the Abyss, the ones you opened... this one has thought of them every night.” *She looks at you.* “What you did with them. What it means for these.”`,
          ["noble", `They went free. These can too.`, `The lantern souls went free. These can too, when they're ready.`, `*She nods slowly.* “Free when ready.” *She watches a faint soul drift up and vanish into the dusk.* “Some are ready now. Some will need a long time.” *A small smile.* “This one knows about long times.”`, `Free when ready. Not before. That is the kindest door I know.`, { trust: 3, righteous: 1 }, { req: { flag: "lantern_souls_freed" } }],
          ["villain", `They rode with me for vengeance. These may want the same.`, `The lantern souls rode in my shadow for vengeance. These may want the same.`, `*The lanterns dim a little.* “Vengeance.” *She looks at the souls around her.* “Some do. This one can see it, like a red thread.” *Very calm:* “She will not stop them. She will only ask them to wait until she has written down their names.”`, `Some of the dead want blood. I will let them. After the paperwork.`, { awe: 3, corruption: 2 }, { req: { flag: "lantern_souls_devoured" } }],
          ["noble", `They watch the provinces for us now. These could too.`, `The lantern souls keep watch in every graveyard now. These could join them.`, `*She considers this with professional interest.* “Witnesses in every graveyard.” *She nods.* “A great many graveyards. A great many witnesses.” *Dry:* “Heaven will never misbehave unobserved again.”`, `A watch of the dead. Over the living. Gentle. Watchful. Like me.`, { trust: 2, awe: 1 }, { req: { flag: "lantern_souls_sworn" } }],
          ["noble", `Some will want rest. Some won't. Ask them.`, `Some will want rest, and some won't. Ask each of them, Yao.`, `*She nods slowly, as if you'd confirmed an old suspicion.* “Ask.” *She turns to the nearest soul and bows to it, formally.* “If it please you, what do you wish?” *The soul flickers, astonished. No one has asked it anything in a very long time.*`, `Ask the dead what they want. Nobody does. He does. Now I will, every one.`, { trust: 3, righteous: 1 }],
          ["intimate", `Whatever they need, you'll know. You always do.`, `Whatever they need, Yao, you'll know. You always do with the dead.`, `*She looks down at a very small soul curled near her feet.* “This one does know.” *Softly:* “They need to be called by name. And to not be alone while they wait.” *She looks at you.* “That is all anyone needs, really.”`, `Named and not alone. That is all I needed too. He gave me both.`, { affection: 3, trust: 1 }],
        ],
        [
          `*She stands, lantern in hand, souls drifting around her.* “This one would like to ask something for herself.” *She has asked you for warmth, and for your shoulder; never yet for anything that would outlast her.* “A hall. On Cloudpeak's north slope. For every soul the Script wrote out. A place to wait without being forgotten.” *She bows, formally.* “Will her husband grant it?”`,
          ["noble", `Granted. Name it what you like.`, `Granted, Shu Yao. And name it whatever you like.`, `*She straightens slowly.* “The Hall of the Unwritten.” *She says it like a vow.* “For everyone who refused, or was refused.” *She looks at the souls.* “Come. There is somewhere to go now.”`, `My hall. Mine. He said yes as if I had asked him to pass the tea.`, { trust: 3, affection: 2, righteous: 1 }, { setFlag: "shuyao_life_hall_unwritten" }],
          ["intimate", `You never need to bow to ask me.`, `You never need to bow to ask me for anything. Yes.`, `*She stays bowed a moment longer, and when she rises her eyes are wet and silver.* “This one bows because she is grateful. Not because she must.” *She takes your hand.* “Thank you. The Hall of the Unwritten. You will help her build it?”`, `He told me not to bow. I bowed anyway. He understood why. Everything is understood.`, { affection: 4 }, { setFlag: "shuyao_life_hall_unwritten" }],
          ["villain", `Build it so Heaven can see it from above.`, `Build it high enough that Heaven can see it from above.`, `*A cold, small, beautiful smile.* “High.” *She looks at the sky.* “A hall of every soul it erased, lit every night, where it must look down and see.” *She inclines her head.* “Yes. This one will make it very bright.”`, `A lighthouse of the forgotten, aimed at the sky. My husband has excellent taste in revenge.`, { awe: 3, affection: 1, corruption: 1 }, { setFlag: "shuyao_life_hall_unwritten" }],
        ],
      ]
    ),
    talk(
      "shuyao_life09",
      "Warm Until Morning",
      { afterTalk: "shuyao_life08", restHours: 36 },
      "Shu Yao stayed warm until morning. She intends to make a habit of it.",
      [
        [
          `*She comes to you at the second bell again, but this time she doesn't stop inside the door. She walks straight to the bed and sits on it, and pats the space beside her, and looks at you with very dry, very patient expectation.* “This one has a request,” she says. “Again. She has decided this is a tradition.”`,
          ["charm", `A weekly tradition? Nightly?`, `A weekly tradition, or a nightly one?`, `*She considers it seriously.* “This one is four hundred years behind.” *She folds her hands.* “Nightly, until she has caught up.” *Dry:* “That will take some time.”`, `Four hundred years of nights to make up. I am going to be very diligent.`, { affection: 3 }],
          ["intimate", `I've been waiting for you all evening.`, `I've been waiting for you all evening, Shu Yao.`, `*Her face goes still with surprise, and then soft.* “Waiting.” *She tests the word in her mouth.* “For this one.” *A breath.* “It is strange, to be waited for. She was always the one who waited.”`, `He waited for me. All evening. The wheel has turned all the way round.`, { affection: 4 }],
          ["noble", `You walked through the door. Not the wall.`, `You came through the door tonight. Not the wall.`, `*She looks at the door, then at her feet, surprised.* “So this one did.” *A small, wondering smile.* “She did not think about it. Her feet simply chose the door.”`, `I used the door. Like a living woman. I did not even notice.`, { trust: 2, affection: 2 }],
        ],
        [
          `*She takes your hand and puts it flat against her chest, over her heart. Under the coolness, faint and slow, something beats.* *Once. Then nothing, long enough for you to count three. Once again.* *Her eyes are enormous.* “Do you feel that?”`,
          ["intimate", `I feel it. Your heart.`, `I feel it, Yao. Your heart.`, `*Her breath shakes, a real breath that she needs.* “Four hundred years.” *Her hand covers yours.* “It started three nights ago. This one did not tell you. She wanted to be sure it was not a dream.” *Whisper:* “Ghosts do not dream.”`, `My heart. Beating under his hand. I will never be cold again.`, { affection: 4, trust: 1 }, { req: { flag: "shuyao_life_seeks_flesh" } }],
          ["noble", `I feel it. Our bond, in you.`, `I feel it. That's our bond, living in you.`, `*She closes her eyes.* “It is your heartbeat. Borrowed.” *She keeps your hand pressed there.* “This one chose to stay as she is. But it seems she keeps a little of you inside.” *A small smile.* “She does not mind at all.”`, `I am still a ghost. With his heart beating in me. That is a better thing than living.`, { trust: 3, affection: 2 }, { req: { flag: "shuyao_life_stays_ghost" } }],
          ["intimate", `I feel something. Is it yours or mine?`, `I feel something. Is it yours, or mine?`, `*She thinks about it, very seriously, with your hand over her heart.* “This one does not know.” *A faint, wondering smile.* “Perhaps it does not matter whose. Perhaps that is what partners are.”`, `His or mine. It beats. That is what matters. He taught me that things can be both.`, { affection: 3, trust: 2 }],
          ["charm", `Your heart's racing. Something on your mind?`, `Your heart's racing, my dear. Something on your mind?`, `*The teacup laugh, unsteady.* “Something.” *She pulls you closer by your collar.* “Many things. This one is a very improper ghost tonight.”`, `Improper. Racing. Every word he says makes it faster. Unfair.`, { affection: 3 }],
        ],
        [
          `*She lies back among the cushions and pulls you down with her, and for once she doesn't hold you carefully, as if you might break.* “Tonight this one would like to stay warm until morning.” *Her voice is a breath in the dark.* “Not borrowed. Not until dawn. Until morning, and after.”`,
          ["intimate", `Until morning, and after.`, `Until morning, and after, Shu Yao.`, `*She smiles, and the lanterns dim themselves without being asked, and she is warm, and stays warm, and in the morning she is still there, asleep, which ghosts cannot do.*`, `I slept beside him and woke up warm. Ghosts do neither. I have stopped keeping a list of what ghosts do not do.`, { affection: 4, trust: 2 }, { fade: true }],
          ["villain", `I'll keep you warm. Whether you like it or not.`, `I'll keep you warm, whether you like it or not.`, `*Her eyes gleam, quietly fierce.* “This one likes it.” *She draws you down.* “She would like it a great deal more than she has said.” *The lanterns go out all at once.*`, `Whether I liked it or not. I liked it. Every hour of it.`, { affection: 3, awe: 1 }, { fade: true }],
          ["noble", `Let the lanterns stay lit tonight.`, `Leave the lanterns lit tonight. I want to see you.`, `*She hesitates, then nods, and the lanterns stay lit, silver and steady.* “This one has never been seen like this.” *She doesn't look away.* “Look, then, husband. All night.”`, `Seen in the light. All of me. I did not die of it. I lived of it.`, { affection: 3, trust: 2 }, { fade: true }],
        ],
      ]
    ),
    talk(
      "shuyao_life10",
      "Not Tired of Walking",
      { afterTalk: "shuyao_life09", restHours: 48, minChapter: 13 },
      "Shu Yao read her book beyond the sky. It ended at twenty-six. She has decided it doesn't get the last word.",
      [
        [
          `*In the library beyond the sky, Shu Yao found her book. It was very thin.* *Now she sits on the lantern hall's steps at dusk, the book on her knees, unopened.* “Twenty-six years.” *She runs a finger along the spine.* “And then a blank. Four hundred years of blank. Heaven did not even bother to write what happened to the ghost.”`,
          ["noble", `Then you wrote them yourself. Every year.`, `Then you wrote those years yourself, Yao. Every one.`, `*She looks at the hall behind her, the lanterns, the souls.* “Herself.” *She opens the book to the blank pages.* “Four hundred years of lanterns. Every name.” *A slow, astonished smile.* “This one did write them. Just not on paper.”`, `My blank years were full. Heaven did not look. I was busy.`, { trust: 3, affection: 1 }],
          ["intimate", `The best years of your life aren't in it.`, `The best years of your life aren't in it. Heaven never saw them.`, `*She looks up at you.* “The best years.” *Her voice is very soft.* “They are the ones after the blank. With you.” *She closes the book.* “Heaven does not get those. They are only ours.”`, `Only ours. Not even the Script knows what happened. I like that more than anything.`, { affection: 4 }],
          ["noble", `The pen's broken. Every blank page is free now.`, `The pen's broken, Shu Yao. Every blank page belongs to whoever lives it.`, `*She holds the thin book against her chest.* “Free.” *She looks at the hall full of souls.* “All of them. And this one.” *A breath.* “No one will ever be written as somebody's grief again.”`, `No more treasures made of dead brides. He broke the pen. I could kiss the sky.`, { trust: 3, righteous: 1 }, { req: { flag: "ending_pen_broken" } }],
          ["villain", `I ate the Script. Your blank is mine to fill.`, `I devoured the Script, Yao. Your blank pages are mine now.`, `*She considers this with perfect composure.* “Yours.” *A very dry, very small smile.* “Then fill them carefully, husband. This one has opinions about her own story.” *She hands you the book.* “Many opinions.”`, `My husband is Heaven now. He will have to ask me first. I will make sure he does.`, { awe: 2, affection: 2 }, { req: { flag: "ending_script_devoured" } }],
          ["charm", `I have the pen. Want me to write you a wedding?`, `I have the pen. Shall I write you a first wedding that went well?`, `*The teacup laugh.* “No.” *She shakes her head firmly.* “This one has had two weddings. One terrible, one perfect.” *She takes your hand.* “She would not trade the terrible one. It brought her here.”`, `He would rewrite my past for me. I would not let him. The rain brought me to him.`, { affection: 3, trust: 1 }, { req: { flag: "ending_pen_kept" } }],
        ],
        [
          `*She sets the book aside and looks out over Cloudpeak, the evening lanterns coming on one by one across the mountain.* “When this one changed her vow, she said 'until we are both tired of walking.'” *She looks at you.* “Where shall we walk, husband? Now that nothing is written?”`,
          ["noble", `Through your Hall. Every lantern, every night.`, `Through the Hall of the Unwritten. Past every lantern, every night.`, `*She looks back at the hall, where thousands of silver lights burn.* “Every night.” *A slow, content breath.* “It is a long walk now. It gets longer every season.” *She takes your arm.* “This one hopes it never ends.”`, `My hall. My walk. My husband. The dead are not lonely any more, and neither am I.`, { trust: 3, affection: 2 }, { req: { flag: "shuyao_life_hall_unwritten" } }],
          ["noble", `Every graveyard in the provinces. Name them all.`, `Every graveyard in the Nine Provinces. Let's name every soul in them.`, `*Her eyes brighten.* “Every graveyard.” *She nods slowly.* “That is a very long walk.” *A small, delighted smile.* “This one would like that very much. Bring good shoes.”`, `A walk through every grave in the world, naming the dead. With him. The most romantic thing I can imagine.`, { trust: 3, affection: 2 }],
          ["intimate", `Nowhere. Here. These steps.`, `Nowhere at all. Here, on these steps, every evening.`, `*She leans her head on your shoulder.* “These steps.” *She watches the lanterns.* “This one has walked very far in four hundred years. She would like to sit, now. Beside you.” *A breath.* “Walking can wait.”`, `I can sit. I do not have to wander. I have somewhere to be. Here.`, { affection: 4 }],
          ["charm", `To the Abyss market. You need new silk.`, `To the Abyss night market. You need new silk. Not white.`, `*She looks down at her pale robes, startled.* “Not white.” *She thinks about it.* “...Lady Mei Ying has suggested violet. Often.” *A faint flush.* “This one would like to see what she looks like in colour.”`, `Colour. After four hundred years of mourning white. He noticed I was still wearing it.`, { affection: 3 }],
          ["intimate", `Wherever Mei Ying is walking. With her.`, `Wherever the fox is walking. With both of us.`, `*Her face goes very soft.* “With both.” *She looks toward the east wing, where a fox-fire lantern burns beside a silver one.* “The ghost, the fox and the villain.” *Quietly:* “Yes. That is where this one would like to walk.”`, `Three of us. Walking. I have never been less alone. I did not know it was possible.`, { affection: 3, trust: 2 }, { req: { flag: "shuyao_life_walks_with_mei" } }],
        ],
        [
          `*She stands, takes your hand, and looks at you with that small, dry, real smile.* “This one has decided something.” *She squeezes your fingers.* “She is not a bit tired. She does not expect to be for a very long time.” *A pause.* “Is her husband tired yet?”`,
          ["intimate", `Not a bit. Not for a very long time.`, `Not a bit. Not for a very, very long time.`, `*She nods once, satisfied, as if a contract had been signed.* “Good.” *She tucks her hand into your arm.* “Then we walk. Slowly. This one startles.”`, `Not tired. Neither of us. That is the vow, kept. That is everything.`, { affection: 4, trust: 1 }],
          ["charm", `A little. Carry me?`, `A little. Will you carry me?`, `*The teacup laugh, out loud.* “Carry the Sovereign.” *She considers your weight seriously.* “This one is a ghost. She could. She would rather you walk beside her and complain.”`, `He wants me to carry him. I will let him complain instead. That is love, I think.`, { affection: 3 }],
          ["noble", `Never. Not while you're walking.`, `Never. Not while you're still walking beside me.`, `*She bows, formally, but her eyes are shining.* “Then this one will never stop.” *She straightens.* “That is a very dangerous promise to make to a ghost, husband. She has a great deal of patience.”`, `Never tired, while I walk. He does not know how long I can walk. He is going to find out.`, { trust: 3, affection: 2 }],
        ],
      ]
    ),
  ],
  // ===================================================================================
  // YAN LUO · Blood Marshal, sworn brother — measured, judicial, gallows wit; the ledger is never closed
  // New flags: yanluo_life_marshal_open / yanluo_life_marshal_feared (how he commands),
  // yanluo_life_dines_with_qiu (Madam Qiu's eighty-year invitation), yanluo_life_ledger_heir (who keeps it after).
  // ===================================================================================
  yanluo: [
    talk(
      "yanluo_life01",
      "First Muster",
      { minMilestones: 5, restHours: 24 },
      "The Blood Marshal has held his first muster. What kind of commander a headsman makes is now on record.",
      [
        [
          `*Dawn on the Celestial Martial Arena. Two hundred disciples stand in ranks before Yan Luo, who wears the obsidian Blood Marshal's cloak and the expression of a man attending his own trial.* *He finds you at the edge of the field.* “Brother.” *Low:* “They are looking at me. All of them. At once. I am used to one at a time, and briefly.”`,
          ["charm", `Briefly? Your speeches are three hours.`, `Briefly? Your verdicts take three hours.`, `*The ledger brush pauses.* “Verdicts are not speeches.” *He looks at the ranks.* “...Though I could read them one. Two hundred names. Alphabetically.” *He seems to consider it seriously.*`, `Brother mocks me before a muster. It helps. I will not tell him.`, { affection: 3 }],
          ["noble", `They chose to be here. Speak to them.`, `They chose to stand here, brother. Speak to them as men who chose.`, `*He looks along the ranks, face by face, as if reading a roll.* “Chose.” *He walks to the front.* *What he says is short, precise and entirely without flourish. At the end, two hundred disciples bow, and he looks shaken by it.*`, `They chose to follow a headsman. I must be worthy of a choice. A new sentence for me.`, { trust: 3 }],
          ["villain", `Let them look. Fear is a fine first lesson.`, `Let them look. Fear is a fine first lesson in discipline.`, `*He nods slowly.* “Fear.” *He steps forward and simply stands there in silence, and the ranks go so still you can hear the wind.* *After a full minute he says,* “Good. Dismissed.” *Nobody moves for a while.*`, `Silence is the oldest instrument of my trade. Brother knows.`, { awe: 2 }],
        ],
        [
          `*Afterward, in the armoury, he sits with his ledger open on his knees and the cloak folded beside him as if it might bite.* “A young man in the third rank asked if he could carry my blade. As an honour.” *He turns a page.* “I refused. He looked as if I had sentenced him.” *He looks up.* “What is the correct procedure, brother?”`,
          ["noble", `Let him carry it. Teach him what it weighs.`, `Let him carry it. And teach him exactly what it weighs.`, `*He considers.* “What it weighs.” *He closes the ledger on his thumb.* “Two hundred names and one framed salt-seller.” *Quietly:* “Yes. He should know that before he wants it.”`, `A blade-bearer. Like a hero's squire. Except I will tell him the truth.`, { trust: 3 }],
          ["villain", `No one touches the blade but you.`, `No one touches the blade but you, brother. Ever.`, `*He nods once, relieved.* “No one.” *He lays a hand on the scabbard.* “It has judged every head I took. It is not an honour. It is a record.” *He looks at you.* “Thank you. I needed the ruling.”`, `My blade stays mine. Brother understands that some things should not be passed hand to hand.`, { awe: 1, trust: 2 }],
          ["charm", `Give him the whetstone instead. And the counting.`, `Give him the whetstone instead. And teach him to count to three hundred.`, `*A short, startling laugh, the kind that unnerves the sect.* “The counting.” *He writes something down.* “Apprentice to the whetstone. He will hate it by stroke one hundred and forty.” *Pause.* “So did I.”`, `Three hundred strokes. A boy at my side, counting. I had forgotten I used to be one.`, { affection: 3 }],
        ],
        [
          `*He stands and settles the obsidian cloak on his shoulders, awkwardly, the way a man tries on a borrowed coat.* “I have walked alone to the block since I was thirty. Now men will follow me there.” *He looks at you.* “Rule on it, brother. What kind of marshal am I to be?”`,
          ["noble", `One who explains every order.`, `One who explains every order, the way you explain every verdict.`, `*He thinks about it with legal care.* “Every order, with reasons.” *A slow nod.* “Slower. Better. They'll argue.” *Dry:* “I look forward to overruling them.”`, `A marshal who explains. Like a judge. That I can be. That I already am.`, { trust: 3, affection: 1 }, { setFlag: "yanluo_life_marshal_open" }],
          ["villain", `One they never see coming. Feared and silent.`, `One they fear without ever knowing why. Silent, and certain.`, `*His eyes glint.* “Silent.” *He draws the cloak closer.* “The Abyss knew me that way. It worked for two centuries.” *A pause.* “It will work for you, brother. That is the only reason I accept.”`, `Fear, for him. I have worn it longer than this cloak. It fits better.`, { awe: 3 }, { setFlag: "yanluo_life_marshal_feared" }],
          ["intimate", `Yourself. They'll learn who that is.`, `Yourself, brother. They'll learn who that is, as I did.`, `*He weighs it as he would a verdict.* “Myself.” *He looks at the cloak.* “I am not certain who that is, outside the ledger.” *A faint, wry smile.* “We will find out together, it seems. Procedure.”`, `Brother trusts me to be myself. I do not know myself. He seems to.`, { affection: 3, trust: 1 }, { setFlag: "yanluo_life_marshal_open" }],
        ],
      ]
    ),
    talk(
      "yanluo_life02",
      "To the People Who Disgraced Us",
      { afterTalk: "yanluo_life01", restHours: 36, minChapter: 10 },
      "Three disgraced men drank to the people who disgraced them, at length. The list has been updated.",
      [
        [
          `*The back room of a wine house below the Grand Mountain Gate. Yan Luo and Xie Wuyou sit across a low table covered in empty jars, and Xie Wuyou is fanning himself grandly.* “Ah, the Sovereign! Sit, sit. We are drinking to the people who disgraced us.” *Yan Luo, very precisely:* “We are on the fourteenth name.”`,
          ["charm", `Who's fifteenth? I'll drink to them.`, `Who's fifteenth? I'll drink to them too.`, `*Xie Wuyou pours with a flourish.* “The Minister of Rites, who said my calligraphy was 'insincere.'” *Yan Luo:* “It was.” *Xie Wuyou:* “It was MAGNIFICENT and insincere.”`, `Brother sat without asking. In a disgraced men's wine house. That is a kind of endorsement.`, { affection: 3 }],
          ["noble", `Add mine. Ten thousand years' worth.`, `Add my list. It's ten thousand years long.`, `*Both men go still.* *Xie Wuyou lowers the fan.* “We may need more jars.” *Yan Luo opens his ledger to a fresh page.* “Begin at the beginning, brother. We have all night.”`, `Brother's list beats ours. We will need a second ledger.`, { trust: 3 }],
          ["villain", `Most of yours are dead. You should toast me.`, `Most of the people on your lists are dead or ruined now. Toast me instead.`, `*Xie Wuyou laughs delightedly.* “To the Sovereign, our disgracer's disgracer!” *Yan Luo raises his cup, very slightly.* “Noted. Under 'debts.'”`, `He takes credit. Fairly. Half those names fell to his schemes.`, { awe: 2 }],
        ],
        [
          `*Several jars later Xie Wuyou is reciting poetry to a lamp. Yan Luo leans toward you, voice level.* “Wuyou asks me every month whether I regret anything.” *He turns his cup.* “I always say: 'regret is for men who were uncertain.'” *He drinks.* “It is a lie. Tell him, if he asks you.”`,
          ["noble", `I won't. That's yours to tell.`, `I won't. That's yours to tell him, brother.`, `*He nods slowly.* “Mine.” *He watches Xie Wuyou wave at the lamp.* “He will cry. He cries at everything after the twentieth name.” *Quietly:* “One day. Not tonight.”`, `Brother leaves my confessions to me. That is a judge's courtesy.`, { trust: 3 }],
          ["intimate", `What do you regret? Tell me instead.`, `What do you regret? Tell me instead.`, `*He does not smile. It is close.* “Eleven.” *He doesn't explain the number; he doesn't need to.* “And the first. Always the first.” *He refills your cup.* “Another night. I will need a clearer head.”`, `I said eleven aloud in a wine house. To him. The ledger feels lighter by one line.`, { affection: 3, trust: 1 }],
          ["charm", `He knows. He's just being polite.`, `He knows, brother. He's just being a polite drunk.`, `*Yan Luo looks at Xie Wuyou, who winks at him over the lamp.* “...Disgraceful.” *His mouth twitches.* “Adding him to the list.”`, `Wuyou knew. For forty years. And drank with me anyway. I will have to forgive him for that.`, { affection: 3 }],
        ],
        [
          `*Xie Wuyou has fallen asleep with the fan over his face. Yan Luo produces a small, battered page and smooths it on the table: the list, thirty names long, some crossed through.* “We cross a name out when they die or are ruined.” *He holds out his brush.* “It is customary for a guest to add one. Who disgraced you, brother?”`,
          ["villain", `The Scribe. Top of the page.`, `The Scribe of Ten Thousand Fates. Top of the page.`, `*He writes it, very neatly, above everyone else.* “Not crossed through.” *He looks at it.* “Yet.”`, `Brother's enemy goes first. Wuyou will be very excited when he wakes.`, { awe: 2, trust: 1 }],
          ["noble", `No one. I disgraced myself, once.`, `No one. I disgraced myself, once, by trusting the wrong disciple.`, `*He studies you.* “Self-indictment.” *He doesn't write anything.* “In my court, a man who confesses is judged more lightly.” *He puts the brush down.* “I find you not guilty, brother. Of that.”`, `He named himself. I acquitted him. First verdict I enjoyed in years.`, { trust: 3, affection: 1 }],
          ["charm", `Xie Wuyou. He cheats at blind Go.`, `Xie Wuyou. He cheats at blind Go with Mo Qing.`, `*A startled, rusty laugh.* *He writes it.* “Xie Wuyou. Charge: cheating. Accomplice: an oracle.” *He blows on the ink.* “He will be furious. It's the first time his name has been on his own list.”`, `Brother put Wuyou on the list. Wuyou will frame it. I will be blamed.`, { affection: 3 }],
        ],
      ]
    ),
    talk(
      "yanluo_life03",
      "The Third Request",
      { afterTalk: "yanluo_life02", restHours: 24 },
      "Dugu Xue asked Yan Luo for a third bout. The headsman has settled what he owes the only person who keeps asking.",
      [
        [
          `*Dugu Xue, on the mountain this week, stands in the Arena gate with two practice swords, grinning.* “Third time, headsman.” *Yan Luo regards her from the armoury bench.* “In three hundred years, no one has asked me twice.” *To you, quietly:* “She has asked three times. I do not know what the law says about three.”`,
          ["charm", `Three is a marriage proposal in the Wastes.`, `In the Wastes, three times is practically a proposal.`, `*Dugu Xue chokes.* *Yan Luo raises one eyebrow by the width of a hair.* “Then I decline the proposal and accept the bout.” *He rises.* “Separately.”`, `Brother teases the sword-maniac through me. Efficient.`, { affection: 3 }],
          ["noble", `It says she likes you. Fight her.`, `The law says she likes you, brother. Fight her.`, `*He considers that.* “Likes.” *He takes the practice sword from her.* “That is a concept I will need to research.” *Dugu Xue laughs and attacks before he's finished the sentence.*`, `Liked. By someone who fights. I suppose that is the only way it could happen to me.`, { trust: 2, affection: 1 }],
          ["villain", `Make her earn the third. Refuse once.`, `Refuse her once. Make her earn the third bout.`, `*He nods.* “Refused.” *Dugu Xue's grin goes feral.* “Oh, now I'm going to make you.” *She does. It takes an hour of chasing him around the courtyard, and he looks very pleased by the end of it.*`, `She made me fight. Nobody makes me do anything. Except brother. And her, apparently.`, { awe: 1, affection: 2 }],
        ],
        [
          `*They fight. He moves like the end of a sentence: no wasted motion, every stroke a verdict. She moves like an argument. Neither wins. At the end, Dugu Xue is laughing on her back and Yan Luo stands over her, breathing hard for the first time you've seen.* “She does not stop,” he says to you. “At all. Even when beaten.”`,
          ["noble", `Neither do you. You just stop differently.`, `Neither do you, brother. You just stop differently.`, `*He looks down at his hands.* “Differently.” *He offers Dugu Xue his hand; she takes it, startled.* “I stop when the sentence is complete. She stops when she's dead.” *A dry nod.* “Different schools.”`, `We are the same, she and I. Different speeds. Brother sees it.`, { trust: 3 }],
          ["charm", `You're smiling. Everyone's terrified.`, `You're smiling, brother. The disciples are terrified.`, `*He touches his own mouth, surprised.* *Around the Arena, outer disciples are backing away.* “...So I am.” *He stops, with visible effort.* “It was not intentional.”`, `I smiled in public. In front of my muster. I will never be feared again. Disaster.`, { affection: 3 }],
          ["villain", `Teach her the killing stroke. She's earned it.`, `Teach her your killing stroke. She's earned it.`, `*He lets the silence pass sentence.* “The executioner's cut.” *He looks at Dugu Xue, flat on the sand, eyes blazing.* “It is not a sword technique. It is a decision.” *A slow nod.* “Yes. She can carry a decision.”`, `I have never taught it. Two hundred years. Brother says she's earned it. She has.`, { awe: 2, corruption: 1 }],
        ],
        [
          `*Later, the two of them sit on the Arena wall passing a gourd, and Yan Luo looks at you over Dugu Xue's head.* “She asked if we are friends.” *His voice is level.* “I said I would consult my brother. I do not know the procedure for friends.”`,
          ["intimate", `Say yes. Then keep saying it.`, `Say yes, brother. Then keep saying it, every time she asks.`, `*He turns to Dugu Xue.* “Yes.” *She punches his shoulder hard enough to unbalance him.* “Finally.” *He rubs it.* “...Is this the procedure?” *She says yes. He writes it down.*`, `Friends. Ledger entry: friend. Two in three hundred years. Brother and the sword-maniac.`, { affection: 3, trust: 1 }],
          ["noble", `Friends spar on the fourth request too.`, `The procedure is simple. Friends spar on the fourth request too.`, `*He nods gravely.* “And the fifth.” *He passes the gourd.* “I will keep a tally.” *Dugu Xue groans.* “He'll keep a TALLY.”`, `A tally of bouts with a friend. Better than a tally of heads.`, { trust: 3 }],
          ["charm", `There's no procedure. That's the point.`, `There isn't one, brother. That's the whole point.`, `*He looks genuinely disturbed.* “No procedure.” *He drinks.* “...Unsettling.” *Pause.* “Acceptable.”`, `No procedure. I have never done anything without one. I will try. Badly.`, { affection: 2, trust: 1 }],
        ],
      ]
    ),
    talk(
      "yanluo_life04",
      "The Cardinal's Kitchens",
      { afterTalk: "yanluo_life03", restHours: 48, minChapter: 9 },
      "Yan Luo has gone after what was left of Cardinal Yin's network. The ledger has a new chapter, and it is very thorough.",
      [
        [
          `*In the Shadow Intelligence Hall, Yan Luo spreads a map of the Upper Citadel covered in red ink.* “Cardinal Yin has answered for his letters. His network has not.” *He taps the map.* “Forty-one agents. Stewards, scribes, two abbots. They framed for him for a century.” *He looks up.* “I would like to collect them, brother. Legally.”`,
          ["noble", `Legally. Trials for every one.`, `Legally. A trial for every one of them, with witnesses.`, `*He nods, satisfied.* “Forty-one trials.” *He makes a note.* “The Citadel will hate it. Trials are slow and very embarrassing.” *A dry glint.* “That is rather the point.”`, `Brother wants every one judged. Openly. That is harsher than any axe.`, { trust: 3, righteous: 2 }],
          ["villain", `Quietly. One a night. Let the rest hear.`, `Quietly. One a night, and let the others hear about it.`, `*He considers the map.* “The Abyss method.” *He nods.* “By the twentieth, the rest will confess unprompted. It saves paperwork.” *He looks at you.* “Efficient, brother.”`, `Fear does half the work of justice. Brother knows. So do I.`, { awe: 2, demon: 1 }],
          ["villain", `Start with his cook. You already own him.`, `Start with the Cardinal's cook. You bought him with the Cardinal's own gold.`, `*The faintest smile.* “The cook.” *He produces a sheet of paper in cramped kitchen handwriting.* “He has been writing to me weekly. Forty-one names. Recipes in the margins.” *He sets it on the map.* “The duck is excellent.”`, `The Cardinal's gold bought me the Cardinal's whole house. Brother planned it years ago.`, { awe: 3 }, { req: { flag: "yanluo_gold_kept" } }],
          ["noble", `Take your muster. Explain every warrant.`, `Take your muster with you, brother. Explain every warrant to them first.`, `*He nods.* “Every warrant, with reasons.” *He looks almost pleased.* “Forty-one arrests by men who know exactly why.” *Dry:* “The agents will find it very disconcerting to be arrested by people who agree with the charges.”`, `My men understand the law they enforce. The Abyss never had that. Cloudpeak will.`, { trust: 3 }, { req: { flag: "yanluo_life_marshal_open" } }],
        ],
        [
          `*The arrests take a month. On the last night, Yan Luo stands before the final agent: a frightened steward of sixty, kneeling in the Citadel's lower hall.* “He framed eleven men for the Cardinal,” Yan Luo says. “Four were executed.” *His voice doesn't change.* “One by me.”`,
          ["noble", `Then you can't judge him alone. I'll sit with you.`, `Then you can't judge him alone, brother. I'll sit beside you.`, `*He looks at you, and something unclenches in his shoulders.* “Recusal.” *He nods.* “Yes. That is correct procedure.” *He sits beside you, and lets you speak the sentence.*`, `Brother took the sentence I couldn't trust myself with. That is what a court is for.`, { trust: 3, affection: 1 }],
          ["villain", `Then judge him as harshly as you judged yourself.`, `Then judge him exactly as harshly as you've judged yourself.`, `*He weighs it as he would a verdict.* “As harshly as myself.” *He looks at the steward.* “Then you will spend the rest of your life writing the names of the men you framed. Every morning. Until you know them better than your own.”`, `My own sentence, passed on. Fitting. Terrible. Brother saw it first.`, { awe: 2, trust: 1 }],
          ["intimate", `You're shaking, brother.`, `You're shaking, brother. Only slightly. I can see it.`, `*He looks at his own hand.* “So I am.” *He closes it.* “The fourth man. Gao Ren's case was the first I found. This is the second like it.” *Very quietly:* “I do not know how many more there will be.”`, `Brother saw my hand. I will let him. Two hundred years of steady hands, and he sees them shake.`, { affection: 3, trust: 1 }],
        ],
        [
          `*Afterward, on the Citadel's terrace, he closes his ledger on forty-one new entries.* “It is complete.” *He doesn't sound relieved.* “Brother. When the Cardinal's last steward is judged, what is a headsman for?”`,
          ["noble", `For whoever is framed next. You'll catch it first.`, `For whoever is framed next. You'll be the first to notice.`, `*He nods slowly.* “The first to notice.” *He looks over the Citadel.* “I have seen more false verdicts than any man living.” *Dry:* “It seems I am an expert witness.”`, `Not a headsman. A witness. A better trade, at my age.`, { trust: 3, righteous: 1 }],
          ["villain", `For Heaven. It's still on the docket.`, `For Heaven, brother. It's still on the docket.`, `*His eyes glint in the starlight.* “Pending.” *He turns the ledger over. Inside the back cover, in very small characters, it says “the author.”* “I have been saving the largest case for last.”`, `The sky is still on my list. Brother never lets me forget the docket.`, { awe: 2 }],
          ["intimate", `For dinner. You've skipped three.`, `For dinner. You've skipped three this week alone.`, `*He blinks.* “Three.” *He considers this as if it were a legal error.* “...Tie Shan will have noticed.” *Grim:* “He will have counted.”`, `Brother counts my meals. So does the shield. I am surrounded by men who count.`, { affection: 3 }],
        ],
      ]
    ),
    talk(
      "yanluo_life05",
      "Madam Qiu's Standing Invitation",
      { afterTalk: "yanluo_life04", restHours: 48 },
      "For eighty years a tea-house owner has invited the headsman to dinner. This month his answer has changed.",
      [
        [
          `*A letter on Yan Luo's armoury bench, in the same flowing hand you've seen every month: lavender paper, a tea-house seal from the Velvet Abyss.* *He doesn't open it. He sets it on top of a neat stack of identical, unopened letters, eighty years tall.* “Madam Qiu,” he says, before you can ask. “She runs the Lantern Tea House. She asks me to dinner. Monthly.”`,
          ["charm", `For eighty years? That's devotion.`, `Monthly, for eighty years? That's either devotion or a siege.`, `*He weighs the sentence.* “She is very patient.” *He looks at the stack.* “Nine hundred and sixty letters. I have read the first. I returned the answer: ‘An executioner does not dine.’”`, `Brother counted the letters in his head. Of course he did. So did I.`, { affection: 3 }],
          ["noble", `Why have you never gone?`, `Why have you never gone, brother?`, `*He runs a thumb down the edge of the stack, letter by letter, as if counting heads.* “Because the man who sits at her table will be judged by her neighbours.” *He straightens the stack.* “A headsman's company is a sentence. I would not pass it on her.”`, `He asked the real question. I gave the real answer. It sounds worse aloud.`, { trust: 3 }],
          ["villain", `You've kept every one. Unopened.`, `You've kept every one of them. Unopened. That's evidence, brother.`, `*He looks at the stack while the lamp gutters and steadies.* “...Evidence of what?” *He seems genuinely unsure.* “Rule on it, brother. I am too close to the case.”`, `Evidence. Of what? Of something I have not let myself name. Eighty years.`, { awe: 1, affection: 2 }],
        ],
        [
          `*He opens the newest one, finally, with a paper knife, very precisely, and reads it aloud in his level voice.* “'Lord Yan. The plum blossoms are out. I have made the lotus-root soup you liked, in the year of the Empress's jubilee. If you will not come, I will drink the wine myself and toast your absence, as usual.'” *He lowers it.* “As usual.”`,
          ["noble", `She's been toasting your absence for eighty years.`, `She's been toasting your absence for eighty years, brother.`, `*He looks at the stack.* “Nine hundred and sixty toasts.” *He sets the letter down very carefully.* “I did not consider her side of the ledger.” *Quietly:* “That is a serious oversight.”`, `Eighty years she drank alone. To me. I thought I was sparing her.`, { trust: 3, affection: 1 }],
          ["intimate", `You liked the soup. Eighty years ago.`, `You liked her lotus-root soup, eighty years ago. She remembers.`, `*He's very still.* “The jubilee.” *A long breath.* “It was the only time I sat at her table. The Empress ordered all officials to attend.” *Quietly:* “I had two bowls. She noticed.”`, `Two bowls, eighty years ago. She noticed. She remembered. Gods of the Abyss.`, { affection: 3, trust: 1 }],
          ["charm", `Your neighbours already fear you. She doesn't.`, `Her neighbours already know who you are. She clearly doesn't care.`, `*He considers this with legal care.* “The defendant appears unconcerned by the sentence.” *He looks at the letter.* “...That does change the case.”`, `She does not care what I am. Brother says so like it is simple. It is not. It might be.`, { affection: 3 }],
        ],
        [
          `*He holds a fresh sheet of paper and a brush, and hasn't moved for some time.* “I have written 'An executioner does not dine' nine hundred and sixty times in my head.” *He looks at you.* “Brother. What does a Blood Marshal of Cloudpeak write?”`,
          ["noble", `“I'll come for the soup.” Then go.`, `Write “I'll come for the soup.” Then go, brother.`, `*He writes it, very slowly, exactly as you said.* *Then he adds a second line, and doesn't show you.* *He seals it.* “If she poisons me for eighty years of rudeness, I would consider it just.”`, `I am going to dinner. A headsman. In a tea house. Sentenced to soup.`, { trust: 3, affection: 2 }, { setFlag: "yanluo_life_dines_with_qiu" }],
          ["intimate", `Go yourself. Don't write. Knock.`, `Don't write anything. Go yourself, and knock.`, `*He sets the brush down.* “Knock.” *He stands, puts on the obsidian cloak, takes it off again, puts on a plain grey robe instead.* “...Without the cloak.” *He looks at you.* “Correct?”`, `Without the cloak. As myself. Brother keeps asking me to be that. I do not know how. I'm going.`, { affection: 4 }, { setFlag: "yanluo_life_dines_with_qiu" }],
          ["villain", `Nothing. Let her keep asking. It's safer.`, `Nothing, brother. Let her keep asking. It's safer for her.`, `*He looks at the stack and squares it with the edge of the bench.* “Safer.” *He sets the new letter on top, unanswered.* “Yes. That has always been my ruling.” *A pause.* “I find it less convincing this year.”`, `Safer. I have said it eighty years. Brother repeated it, and it sounded like cowardice.`, { awe: 1, trust: 1 }],
        ],
      ]
    ),
    talk(
      "yanluo_life06",
      "Count One",
      { afterTalk: "yanluo_life05", restHours: 36, minChapter: 11 },
      "Yan Luo has heard what Heaven did to the Sovereign's first life. The charges against the Scribe have a new count, at the top.",
      [
        [
          `*After the Starfall Court, Yan Luo sits on the cliff edge where he always drafts charges, ledger open, brush moving steadily.* *He doesn't look up when you sit.* “{fullName}.” *Your old name, said in his level voice.* “Founder of Cloudpeak. Erased. His disciples turned. His sect burned.” *Scratch, scratch.* “I am drafting the count.”`,
          ["noble", `It was ten thousand years ago, brother.`, `It was ten thousand years ago, brother. Let it lie.`, `*His brush doesn't stop.* “There is no statute of limitations on erasure.” *He finishes a line.* “In my court, a crime against a man's name runs as long as the name is missing.”`, `Brother would let it go. I will not. That is what I am for.`, { trust: 3 }],
          ["villain", `Make it count one. Above everything.`, `Make it the first count. Above everything else.`, `*He turns back to the head of the sheet and writes, so that no clerk in Heaven can mistake which charge comes first.* “Count One: the unwriting of a man who refused.” *He looks at you.* “Yes. That is where it belongs.”`, `Count one. My brother's name. The case I was always building, without knowing.`, { awe: 2, trust: 2 }],
          ["intimate", `You said my old name like a verdict.`, `You said my old name like a verdict, brother.`, `*He stops writing.* “Did I.” *He considers.* “...It is a verdict. It says: this man existed. Heaven said he did not.” *He looks at you.* “I find for the man.”`, `I said his name like a sentence. It was the gentlest sentence I have ever passed.`, { affection: 3, trust: 1 }],
        ],
        [
          `*He sets the brush down.* “Witnesses.” *He looks at you.* “For a charge of erasure, I need someone who remembers the man as he was. You cannot testify on your own behalf.” *Dry:* “Procedure.”`,
          ["noble", `Chi Yue remembers. She was there.`, `Chi Yue remembers. She was there, ten thousand years ago.`, `*His eyebrows rise.* “The Matriarch.” *He writes it down.* “A thirty-thousand-year-old demonic witness.” *Pause.* “The defence will object. I will overrule it.”`, `The oldest witness alive, for my brother's case. The Scribe will choke.`, { trust: 2, awe: 1 }],
          ["villain", `Mo Qing's line. They kept the memory.`, `Mo Qing's disciple line. They kept my memory for ten thousand years.`, `*He nods slowly.* “Ten thousand years of testimony.” *He writes.* “Hearsay, technically. Very old, very fond hearsay.” *A dry glint.* “Admissible.”`, `A line of disciples who refused to forget. Better witnesses than any court has had.`, { trust: 2, awe: 1 }],
          ["charm", `You. You've known me longest of the new ones.`, `You, brother. You've judged me more carefully than anyone.`, `*He stares at you.* “Me.” *He thinks about it.* “...I have eleven verdicts on you, from the day you first judged in my court.” *He touches the ledger.* “They are not all flattering.” *Pause.* “They are all accurate.”`, `Brother wants me as his witness. I have been keeping his record all along.`, { affection: 3, trust: 1 }],
        ],
        [
          `*He closes the ledger.* “The count stands at the head of the sheet now.” *He looks out at the sky.* “When we stand before the author, brother, do you want to speak the first count yourself? Or shall I?”`,
          ["noble", `You. It's your court.`, `You, brother. It's your court. I'm only the plaintiff.`, `*He inclines his head, slowly.* “My court.” *Something settles in his face.* “Then I will read them all, in the order they were committed, and yours first.” *Dry:* “It will take some time. Heaven can wait.”`, `My court. At the top of the sky. Brother gives me the honour as if it were obvious.`, { trust: 3, affection: 1 }],
          ["villain", `I'll speak it. You'll read the sentence.`, `I'll speak the first count myself. You'll read the sentence.`, `*His eyes glint.* “The sentence.” *He opens the ledger to its last page, which is blank.* “I have not drafted it yet. I have been waiting to know what you would want.” *He looks at you.* “Tell me when you know.”`, `The sentence on Heaven. Brother wants me to read it. I will need a very good voice that day.`, { awe: 2, trust: 2 }],
          ["intimate", `Together. Side by side.`, `Together, brother. Side by side, one count each.`, `*He lets the silence pass sentence.* “One each.” *A short, rusty laugh.* “Two thousand counts each. We will be hoarse.” *He looks at you.* “Agreed. Side by side.”`, `Side by side, before Heaven. Two disgraced men, reading the charges. Wuyou would weep.`, { affection: 3, trust: 2 }],
        ],
      ]
    ),
    talk(
      "yanluo_life07",
      "Shield and Axe, Again",
      { afterTalk: "yanluo_life06", restHours: 48, minChapter: 11 },
      "The shield and the axe have spent another night on the same wall. The sect is beginning to suspect they enjoy it.",
      [
        [
          `*Midnight on the Grand Mountain Gate. Tie Shan, on the mountain this week, sits on one side of the gatehouse with his shield, Yan Luo on the other with his whetstone. They have not spoken in an hour. Yan Luo is counting strokes under his breath.* “Two hundred and twelve.” *Tie Shan:* “Two hundred and thirteen.” *Yan Luo, without pausing:* “...One.”`,
          ["charm", `You made him start over.`, `You made him start over, elder brother.`, `*Tie Shan doesn't look up from his carving.* “He counts out loud. I help.” *Yan Luo, flatly:* “One hundred and four.” *Tie Shan:* “Hundred and three.” *Yan Luo closes his eyes.* “...One.”`, `The shield is trying to kill me with arithmetic. Brother is laughing. I will remember this.`, { affection: 3 }],
          ["noble", `Sit between them. Say nothing.`, `Sit down between them and say nothing at all.`, `*You sit. The three of you stay on the wall. Yan Luo reaches three hundred uninterrupted for the first time in a week. Tie Shan, without comment, passes him a dumpling.*`, `Three on the wall. No words. Three hundred strokes complete. A good night.`, { trust: 3 }],
          ["villain", `Bet on who breaks first.`, `I'll wager on which of you breaks first.`, `*Both men look at you.* *Tie Shan:* “Him.” *Yan Luo:* “Him.” *They look at each other.* *Neither speaks again for an hour, out of pure stubbornness, and the whetstone and the carving knife go on in perfect, competitive silence.*`, `Brother set us against each other. We know. We're doing it anyway. It is the best watch in years.`, { awe: 1, affection: 2 }],
          ["noble", `Your second watch together. Or your fiftieth?`, `Is this your second watch together, brothers? Or your fiftieth?`, `*Tie Shan:* “Forty-one.” *Yan Luo, precisely:* “Forty-two. He doesn't count the night of the Echo tide.” *Tie Shan:* “That was a battle, not a watch.” *They argue about it, at length, without heat.*`, `Forty-two watches with the shield. One was a battle. It still counts. I keep a ledger.`, { trust: 3, affection: 1 }, { req: { flag: "tieshan_watch_with_yanluo" } }],
        ],
        [
          `*Tie Shan goes to check the north wall. Yan Luo watches him go.* “He fed me for three days after the Abyss coup. Without a word.” *Stroke.* “I have been trying to determine what I owe him. The ledger has no column for stew.”`,
          ["noble", `You owe him a watch. You've been paying.`, `You owe him exactly what you've been paying. Watches.`, `*He considers it.* “Watches for stew.” *Stroke.* “That is an exchange rate the Abyss would find absurd.” *Stroke.* “It seems fair to me.”`, `Watches for stew. Brother balanced my account without opening the ledger.`, { trust: 3 }],
          ["intimate", `Nothing. That's what brothers do.`, `Nothing at all, brother. That's what brothers do.`, `*The whetstone stops.* *He looks at the north wall where Tie Shan's shape walks against the stars.* “Brothers.” *He resumes.* “He calls me the butcher.” *Stroke.* “I have decided it is affectionate.”`, `The butcher. Affectionate. I will not tell him I decided this.`, { affection: 3, trust: 1 }],
          ["charm", `Open a stew column. He'll be honoured.`, `Open a column for stew. He'll be deeply honoured.`, `*A short, startling laugh.* *He opens the ledger and, very neatly, rules a new column.* “Stew.” *He enters three bowls.* “And one dumpling.” *He looks at you.* “Precision.”`, `A stew column. In my ledger of heads. Brother has ruined my bookkeeping. I'm grateful.`, { affection: 3 }],
        ],
        [
          `*Dawn. Tie Shan returns, knocks twice on the gatepost and once, after a hesitation, on Yan Luo's shoulder.* *Yan Luo's hand stops halfway to his blade, and stays there.* *Tie Shan walks off without a word.* *Yan Luo looks at you.* “Did he just…”`,
          ["intimate", `He did. Twice for walls. Once for you.`, `He did. Twice is for walls he trusts. Once is for you.`, `*Yan Luo stares after him.* “Once.” *He touches his shoulder where the knock landed.* “I will need to research the protocol for knocking back.”`, `The shield knocked on me. Once. Two hundred years of men flinching from my shadow. He knocked.`, { affection: 4 }],
          ["charm", `You're blushing, brother. In daylight.`, `You're blushing, brother. In broad daylight.`, `*He is not, by any visible measure, blushing.* *He also refuses to look at you for the next quarter-hour.* “Two hundred and twelve,” he says to the whetstone, very firmly.`, `I am not blushing. Brother says I am. Brother is a liar. A perceptive liar.`, { affection: 3 }],
          ["noble", `Knock back. Next watch.`, `Knock back, next watch. Twice. He'll understand.`, `*He nods slowly.* “Twice. Next watch.” *He enters it in the ledger, under a new column he labels simply: “Owed.”*`, `A debt I am glad to carry. First of its kind.`, { trust: 3, affection: 1 }],
        ],
      ]
    ),
    talk(
      "yanluo_life08",
      "Echoes in the Dock",
      { afterTalk: "yanluo_life07", restHours: 48, minChapter: 11 },
      "Heaven sent its heroes back as Echoes. Yan Luo insisted they be tried before they were destroyed. The trial was very short and entirely correct.",
      [
        [
          `*The Echo tide has broken, but a dozen Echoes were captured alive: Heaven's perfect heroes, glowing faintly, chained in the Arena.* *Yan Luo walks the line, ledger under his arm.* “Brother. Everyone wants them destroyed.” *He stops before Lin Feng's Echo, which looks at him with gold, empty eyes.* “I would like to try them first.”`,
          ["noble", `Every being deserves a hearing.`, `Every being deserves a hearing, even Heaven's copies.`, `*He nods.* “Even copies.” *He opens the ledger.* “Echo of Lin Feng. Do you understand the charges?” *The Echo says nothing. It doesn't understand anything. He writes that down too.*`, `Brother lets me try the untryable. Because procedure matters most when it seems pointless.`, { trust: 3, righteous: 1 }],
          ["villain", `Why? They're not men. They're puppets.`, `Why, brother? They're not men. They're Heaven's puppets.`, `*He looks at the Echo.* “Precisely.” *He turns a page.* “If they are puppets, the trial is of the puppeteer. They are evidence.” *A dry glint.* “I would like them entered into the record before you eat them.”`, `Evidence before destruction. The order of operations. Brother likes my order.`, { awe: 2 }],
          ["charm", `They can't answer. It'll be a short trial.`, `They can't answer, brother. It'll be a very short trial.`, `*A headsman’s stillness.* “The best kind.” *He addresses the line of Echoes formally.* “The defendants will remain silent.” *They do.* “Thank you. Most cooperative defendants I have ever had.”`, `Silent defendants. A headsman's dream. Brother appreciates the joke. Nobody else would.`, { affection: 3 }],
          ["villain", `Your men want them dead. Let them watch you refuse.`, `Your men want them dead, brother. Let them watch the man they fear refuse.`, `*He considers the ranks of silent, frightened disciples around the Arena.* “Fear, used for patience.” *He nods.* “They will learn that the most feared man in the sect waits for evidence.” *He opens the ledger.* “A useful lesson.”`, `My silence taught them fear. Now it will teach them procedure. Brother turns every weapon twice.`, { awe: 2, trust: 1 }, { req: { flag: "yanluo_life_marshal_feared" } }],
        ],
        [
          `*He reads the charges against Duan Lie's Echo, Ye Xuan's, Jiang Wuya's: every scene Heaven wrote for them, every villain they were meant to kill on schedule.* *At the end he closes the ledger.* “Not guilty.” *The Arena murmurs.* “Of anything. They had no choice. They are the instrument.” *He looks up at the sky.* “The verdict is reserved for their author.”`,
          ["noble", `Then release them. Let them go back to dust.`, `Then release them, brother. Let them go back to dust in peace.`, `*He nods slowly.* “Peace.” *One by one, as you watch, the Echoes are unchained, and one by one they crumble into soft gold dust that blows away over the Arena wall.* “Acquitted,” he says quietly. “All of them.”`, `A headsman acquitting heroes. The first mercy I have ever enjoyed passing.`, { trust: 3, righteous: 2 }],
          ["villain", `Then their luck is evidence. I'll keep it.`, `Then their stolen luck is evidence. I'll take it into custody.`, `*He considers this with legal seriousness.* “Seized as evidence.” *He nods.* “Pending the trial of the author.” *He watches the gold threads lift from the Echoes and drift toward you.* “Keep it well, brother. I may need it produced in court.”`, `The evidence goes into my brother. Unusual custody. I approve.`, { awe: 3, demon: 1 }],
          ["intimate", `You sound tired. Even you.`, `You sound tired, brother. Even you.`, `*He looks at the empty-eyed Echoes.* “Eleven,” he says. “I am remembering the eleven.” *He closes the ledger.* “Some of them were like these. Puppets. I could not tell.” *Quietly:* “Now I can.”`, `Brother hears the tiredness. The eleven are heavier today. Lighter tomorrow, maybe.`, { affection: 3, trust: 1 }],
        ],
        [
          `*Evening. He sits in the empty Arena with his ledger.* “Brother. When I was young I believed my blade was the end of every story.” *He turns a page.* “Today I learned I was only ever a scene in someone else's.” *He looks up.* “Is that what you felt? When you first saw the Script?”`,
          ["noble", `Yes. And then I decided to stop being one.`, `Yes. And then I decided to stop being one.`, `*He nods slowly.* “Decided.” *He looks at his blade.* “That is a word judges use.” *A pause.* “I will decide, then. Not a scene. A court.”`, `Not a scene. A court. Brother taught me the word for what I have always been trying to be.`, { trust: 3 }],
          ["villain", `Yes. And I started writing my own scenes.`, `Yes. And then I started writing my own scenes into theirs.`, `*His eyes glint.* “Into theirs.” *He considers it.* “Forgery.” *Dry:* “In a good cause.” *He writes something in the margin.* “I will allow it.”`, `Brother forges Heaven's script. I let it pass. Some crimes are justice in disguise.`, { awe: 2 }],
          ["intimate", `Yes. It was lonely, until it wasn't.`, `Yes. It was very lonely. Until it wasn't.`, `*He studies you.* “Until it wasn't.” *He closes the ledger.* “I understand that sentence better than any in my book.” *Very quietly:* “Thank you, brother.”`, `Lonely until it wasn't. That is my whole life since he came to the Abyss.`, { affection: 4 }],
        ],
      ]
    ),
    talk(
      "yanluo_life09",
      "The First Head",
      { afterTalk: "yanluo_life08", restHours: 36 },
      "Yan Luo told you about his first execution. He has decided who will keep the ledger when his hand is too old to hold the brush.",
      [
        [
          `*He comes to your study late, sits without being asked, and opens the ledger to its second page, older than any but Gao Ren’s, the ink brown with age.* “I have never shown anyone this page.” *He turns it toward you.* “My first for the Empress. Two hundred years ago. I had not lifted a blade in a hundred years, not since Gao Ren.”`,
          ["noble", `Tell me about him.`, `Tell me about him, brother.`, `*He weighs it as he would a verdict.* “A poet. Accused of mocking the Empress in verse.” *He touches the name.* “He wrote me a poem on the scaffold. About my hands. That they shook.” *A breath.* “They did. They never have since.”`, `A poet's last poem was about my hands. I have kept it two hundred years. Brother is the first to hear.`, { trust: 3 }],
          ["intimate", `You don't have to show me.`, `You don't have to show me this, brother.`, `*He keeps the page turned toward you.* “I know.” *His voice is level.* “That is why I want to.”`, `Brother offered me the door. I chose to stay in the room. That is the difference between confession and interrogation.`, { affection: 3, trust: 1 }],
          ["villain", `Was he guilty?`, `Was he guilty?`, `*He doesn't flinch.* “Yes.” *A pause.* “Of mocking the Empress. Brilliantly.” *He closes his eyes.* “The Empress pardoned that sort of thing as a rule. That year she did not. I never knew why.”`, `Brother asks the only question that matters. Guilty of brilliance. Sentenced for a bad mood.`, { awe: 1, trust: 2 }],
        ],
        [
          `*He takes out a folded scrap of paper, so old it's nearly cloth, and lays it on the page.* “The poem.” *He doesn't read it aloud.* “I asked Ye Mo, a century later, why that year. She said the poet was the Cardinal's man, and the Cardinal had asked for him.” *Level:* “My first head for her was a framing. Like Gao Ren. Twice in one life, and the second time I did not know for a hundred years.”`,
          ["noble", `Then the Cardinal's ledger has one more line.`, `Then the Cardinal's ledger has one more line. Not yours.`, `*He looks at you.* “Not mine.” *He thinks about it carefully.* “Shared, perhaps. The Cardinal asked. I swung.” *He nods slowly.* “But the sentence was written elsewhere. Yes. One more line.”`, `Brother moves the weight where it belongs. Not off me. Beside me. That is fair.`, { trust: 3, righteous: 1 }],
          ["villain", `The Cardinal answered. Did it help?`, `The Cardinal has answered for his letters. Did it help, brother?`, `*He lays a hand flat on the poem.* “No.” *A dry, honest pause.* “It balanced the ledger. Balance is not the same as help.” *He folds the poem.* “I have known that for two hundred years. I keep forgetting.”`, `Revenge balances. It does not heal. Brother knows. He asked anyway, so I would say it.`, { awe: 1, trust: 2 }],
          ["intimate", `Your hands shook. You came back anyway.`, `Your hands shook, brother, and you came back to the block the next morning anyway.`, `*He turns his hands over on the ledger.* “The poet saw them shake.” *He touches the old page.* “Nobody else ever did. I made certain of it.” *Quietly:* “You saw them in the Citadel, and now you have said it twice.”`, `My hands have shaken twice: on a poet’s scaffold, and in the Citadel. Two people have seen it. A poet and my brother.`, { affection: 4 }],
        ],
        [
          `*He closes the ledger and rests both hands on it.* “When I am old, or dead, someone must keep this. Every name, every verdict. Someone who will not use it as a weapon, nor burn it as a shame.” *He looks at you.* “Who, brother? I have thought for a month and cannot rule on it.”`,
          ["noble", `Shen Yi. She judges as carefully as you do.`, `Shen Yi. She's the only one who judges as carefully as you.`, `*His eyebrows rise.* “The sword fairy. Who carried my warrant.” *Nothing, for a moment.* *Then, slowly, a dry and genuine smile.* “She would read every page. She would apologise to every name.” *He nods.* “Yes. Correct ruling.”`, `My ledger to the woman who once came to arrest me. Brother has a talent for justice.`, { trust: 3, affection: 1 }, { setFlag: "yanluo_life_ledger_heir" }],
          ["villain", `Your blade-boy. The one who counts to three hundred.`, `The boy from your muster. The one who learned to count to three hundred.`, `*He considers.* “Wen Hu.” *He nods.* “He reached three hundred yesterday, without losing count, while Tie Shan tried to make him.” *Dry:* “Yes. He has the discipline. I will teach him the rest.”`, `An apprentice. Counting strokes. I was him, once. He will be better.`, { awe: 1, trust: 2 }, { setFlag: "yanluo_life_ledger_heir" }],
          ["intimate", `Me. I'll keep it, brother.`, `Me, brother. I'll keep it.`, `*He looks at you, then at the ledger, then at you again.* *Then he pushes the ledger across the desk, slowly, until it rests in front of you.* “Not yet.” *He doesn't take his hand off it.* “But it will be yours. I find that I am not afraid of that.”`, `My brother will keep my dead. The only hands I would trust with them.`, { affection: 4, trust: 1 }, { setFlag: "yanluo_life_ledger_heir" }],
        ],
      ]
    ),
    talk(
      "yanluo_life10",
      "Verdict Reserved",
      { afterTalk: "yanluo_life09", restHours: 48, minChapter: 13 },
      "Yan Luo has read his own page in the library beyond the sky, and written a verdict on it. The ledger will never close, and he is content with that.",
      [
        [
          `*In the library beyond the sky, Yan Luo found his book and read it standing, perfectly still, the way he reads every case.* *Now he sits on Cloudpeak's highest cliff with a page he copied from it.* “'The executioner kneels; the hero's blade falls; the crowd cheers.'” *He looks at you.* “I was a cheer, brother. That was my purpose. A cheer.”`,
          ["noble", `You were never a cheer. You were a court.`, `You were never a cheer, brother. You were a court, even then.`, `*He reads the copied line once more, as he would a charge sheet.* “A court.” *He folds it.* “In the Script I was a scene. In your sect I was a judge.” *Quietly:* “I prefer the sect.”`, `A court, not a cheer. Brother has always seen what I meant to be.`, { trust: 3 }],
          ["villain", `Then the crowd will cheer your verdict instead.`, `Then let the crowd cheer your verdict on Heaven instead.`, `*His eyes glint.* “My verdict.” *He opens the ledger to its last page.* “I have it drafted. Every count, checked. And now one more.” *He taps the copied page.* “Using a man as applause.”`, `One more count. The crowd will cheer for the right thing this time.`, { awe: 2 }],
          ["noble", `The pen's broken. Your page is blank now.`, `The pen's broken, brother. Your page is blank now.`, `*He holds the copied line up to the light, as if a word might still be hiding in it.* “Blank.” *He folds it carefully and puts it in the ledger, between Gao Ren and the poet.* “Evidence of a crime that can no longer be committed.” *Quietly:* “A good place to stop a case.”`, `The sentence was carried out. Fate is free. My ledger may finally rest. Not close. Rest.`, { trust: 3, righteous: 1 }, { req: { flag: "ending_pen_broken" } }],
          ["villain", `I devoured the author. Your verdict stands.`, `I devoured the Script, brother. Consider your sentence carried out.`, `*He inclines his head, slowly, formally.* “Carried out.” *He writes in the ledger: “Sentence executed by the Sovereign, in person.”* *He looks at you.* “The largest head I have ever recorded.”`, `My brother ate the defendant. Irregular. Final. Entered.`, { awe: 3, demon: 1 }, { req: { flag: "ending_script_devoured" } }],
          ["charm", `I've the pen. Want “kneels” changed to “sits”?`, `I've the pen in my sleeve. Want “kneels” changed to “sits down to dinner”?`, `*A short, startled laugh.* “Dinner.” *He considers it.* “With Madam Qiu. Lotus-root soup.” *He looks at you.* “...That would be an improper use of Heaven's pen, brother.” *Pause.* “Do it.”`, `My brother will forge my ending with soup in it. I will look the other way. Procedure be damned.`, { affection: 3 }, { req: { flag: "ending_pen_kept" } }],
        ],
        [
          `*He closes the ledger.* “Every case I ever opened is closed now, or pending only Heaven.” *He looks out over the provinces.* “Brother. What does a headsman do with the rest of his life?”`,
          ["noble", `Teach. Every court needs a teacher.`, `Teach. Every court in the Nine Provinces needs someone who knows what a false verdict looks like.`, `*He nods slowly.* “A school of evidence.” *Dry:* “The most boring school in the world. I will be a terrible headmaster.” *He considers.* “...I would enjoy it.”`, `Teaching judges. A headsman teaching mercy by example. Brother finds me work I never imagined.`, { trust: 3, righteous: 1 }],
          ["intimate", `Eat soup. Every month. At a tea house.`, `Eat soup. Every month. At a certain tea house in the Abyss.`, `*He turns his cup upside down.* “Every month.” *He looks at the sky.* “She toasts my presence now, instead of my absence.” *Quietly:* “Her neighbours have stopped staring. Mostly.”`, `Dinner with Madam Qiu, monthly. The ledger has a column for it now.`, { affection: 4 }, { req: { flag: "yanluo_life_dines_with_qiu" } }],
          ["villain", `Watch the watchers. Someone will try again.`, `Watch the watchers. Someone will always try to write the world again.`, `*His eyes narrow.* “Always.” *He opens a fresh page.* “Then the ledger stays open.” *He dips the brush.* “I find that I do not mind.”`, `The ledger never closes. Good. I would not know who to be if it did.`, { awe: 2 }],
          ["charm", `Lose to Dugu Xue. Repeatedly. On purpose.`, `Spar Dugu Xue. Lose repeatedly. Watch her face.`, `*A rusty laugh.* “On purpose.” *He thinks about it.* “She would know.” *Dry:* “She would make me pay for it with a hundred more bouts.” *He nods.* “Acceptable.”`, `A retirement of losing to my only other friend. Brother plans my life well.`, { affection: 3 }],
          ["noble", `Train your heir. Slowly. Every page.`, `Train the one who'll keep the ledger after you. Slowly, every page.`, `*He nods.* “Every page.” *He opens to the first one, the poet's.* “Starting here. They should know the worst first.” *Dry:* “Then the soup column, to recover.”`, `My heir will read every name. That is how the dead stay judged fairly after I am gone.`, { trust: 3, affection: 1 }, { req: { flag: "yanluo_life_ledger_heir" } }],
        ],
        [
          `*He stands, settles the obsidian cloak, and hands you the ledger to hold while he does.* “One more entry, brother. For your ears.” *He takes it back, opens a fresh page, and writes, then turns it toward you.* *It reads: “The Sovereign of Cloudpeak. Verdict: brother.”* “Check my figures,” he says. “I would hate to be imprecise.”`,
          ["intimate", `No errors. Not one.`, `No errors, brother. Not a single one.`, `*He closes the ledger very gently.* “Not one.” *He looks at you, and Yan Luo smiles: openly, plainly, without any irony at all, in front of a witness.* “Then it stands.”`, `No errors. The only perfect entry in three hundred years. It was this one.`, { affection: 4, trust: 2 }],
          ["charm", `One error. You forgot “elder.”`, `One error. You forgot to write “elder” before “brother.”`, `*He stares at the page.* *Then he laughs, out loud, the sound that unnerves the whole sect, and adds the word with great precision.* “Elder brother. Ten thousand to three hundred and thirty.” *Dry:* “The arithmetic is disputed.”`, `He corrected me. I have not been corrected in three hundred years. Twice now. Both by him.`, { affection: 3, trust: 1 }],
          ["noble", `Add yours beneath. Same verdict.`, `Add your own name beneath it. Same verdict.`, `*He hesitates, brush hovering.* *Then he writes: “Yan Luo, headsman. Verdict: brother.”* *He looks at the two lines together.* “Joint ruling.” *Quietly:* “That is the first verdict in this book that I am glad to have received.”`, `Two names, one verdict. My ledger was never meant for this. It holds it well.`, { trust: 3, affection: 2 }],
        ],
      ]
    ),
  ],
  // @@MORE@@
};
