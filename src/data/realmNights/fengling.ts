// War-Queen Feng Ling's three nights in her war tent on the black glass (Ashen Blade Wastes).
// Written to her paintings (realmnights/fengling_<set>_<front|back>) and to her canon: realmHalls/ashen_blade_wastes.ts,
// domains/courtsB.ts, domains/oath/oath4.ts, companions/packC.ts, lifeC.ts, dreams/dreamsG.ts.
// robe: the three scars on her back and the morning she ran. silk: why she takes and never accepts (a gift is a price).
// couture: her thirty-fifth birthday, the year she outlived her mother, and the years nobody wrote.

import type { RealmNightDef } from "./types";

export const REALM_NIGHTS_FENGLING: RealmNightDef[] = [
  {
    id: "fengling_robe",
    set: "robe",
    title: "Three Scars Behind Her",
    pages: [
      `*The tent flaps are tied, the brazier is roaring, and the War-Queen of the Ashen Wastes is sprawled across a heap of black furs and old banner-rugs like a cat that has just won a war.* *Her armour stands on its rack behind her, red lacquered scales and a plumed helm, still smelling of the border. What she has kept on is the arming doublet she wears beneath it: dark red brocade worked in gold, cut short above bare, scarred thighs, one leather pauldron strap still buckled over her shoulder because she could not be bothered.* *Her hair is down, wine-dark and loose to her waist. Her feet are bare and black with glass dust.* “Sworn.” *She tests the word.* “Sounds like something you say to a sergeant. Sit, villain. Not on the map.”`,
      `*You sit.* *She swings her legs into your lap without asking and drinks straight from the jug.* “Twelve banners watched me swear to you. Shields on the black glass, the whole camp roaring.” *She wipes her mouth on her wrist.* “Know what I was thinking the whole time? That every one of them was looking at my front.” *She grins, but the grin slides.* “Soldiers look at your front. Chest, sword arm, face. That’s where the wounds go, if you’re any good.” *The brazier spits a spark onto the rug, and she grinds it out with her heel.* *Then she swings her legs down, stands, and pads barefoot behind the armour rack.* “Stay there. I had the Iron Mothers make me something, and if you laugh I’m feeding you to Old Girl.”`,
      `*When she steps out she is wearing a gown.* *Wine-red brocade and black lace, laced tight at the waist and falling to the carpets in heavy folds, gold thread running through it like forge-light. She has pinned her hair up in a soldier’s knot with two long iron pins and kept her bracers on, because she is still Feng Ling.* *She does not face you. She stands with her back to you beside the armour, one hand closed round the shaft of her glaive, and the gown is cut so that her whole back is bare above the lace.* *Across her right shoulder blade run three pale slashes, old and badly healed, puckered where no physician ever stitched them.* “The Mothers argued about the back,” *she tells the armour.* “I said I wanted it bare.” *She looks at you over her shoulder, chin up.* “So look.”`,
      `“In the Wastes a scar on the back means you ran.” *Her grip shifts on the glaive.* “Every captain I ever took a banner off would’ve called me a coward for these. I made sure none of them saw.” *She stares at the plumed helm.* “I was ten. The salt caravan came for Ma at dawn. I went after it with a kitchen knife, and a drover drew on me, and Ma screamed at me to run.” *Her voice goes flat as a blade.* “So I ran. He caught me three times across the back before I reached the wagons, and I kept running, and I didn’t look round. She watched me go. Last thing she ever saw of me was this.” *She rolls the scarred shoulder.* “Twenty-five years, villain. Never run from anything since. Not once. Ask anyone.”`,
    ],
    ask: `“So you tell me. A soldier with three scars on her back: coward, or good daughter?”`,
    answers: [
      {
        label: "“A good daughter. Your mother gave an order.”",
        reply: `*She snorts.* “An order.” *But the glaive stays very still.* “Ma never gave an order in her life. She cooked, she sang off-key, she carried two men’s kit up the passes and called it exercise.” *She works her jaw, the way she does over a casualty count.* “She screamed it like an order, though. Like a captain.” *She turns, slowly, the gown whispering on the rugs.* “First order I ever got. Only one I ever obeyed without arguing.” *She leans the glaive against the rack and comes to you.* “Huh. Twenty-five years ashamed of following orders. Write that down, villain. Funniest thing in the ledger.” *She drops into your lap.* “Now take the pins out. I can’t reach.”`,
      },
      {
        label: "“Neither. You were ten. Those words don’t fit.”",
        reply: `*She opens her mouth to argue, and doesn’t.* “Ten.” *She says it as though somebody else had been ten.* “I keep the recruits back till sixteen. Won’t take a drummer under twelve. Auntie Rong says I’m soft.” *She looks down at her own hand on the glaive.* “If one of my brats ran from a drover with a sabre, I’d give her a bowl of millet and a medal.” *A rough laugh, cracked down the middle.* “Gods. I’d flog any captain who called her a coward.” *She lets the glaive go and turns to you, the gown slipping off one shoulder.* “Fine. I was ten. You get to be right once tonight, banner-lord. Pick your moment.”`,
      },
      {
        label: "Kiss each scar, one by one, without a word",
        reply: `*She goes rigid at the first.* *By the second her breath has stopped. At the third her forehead drops against the cold lacquer of her armour, and the War-Queen of the Ashen Wastes makes a sound no captain of the twelve banners has ever heard.* “Nobody’s touched them.” *Thick.* “Not a physician. Not anyone. I’ve slept with my back to the tent wall for twenty-five years.” *She does not turn round. She reaches back blindly, finds your hand and drags it flat over the scars, and holds it there with her own.* “There. Now they’re yours as well. Don’t you dare give them back.”`,
      },
    ],
    close: `*You never do see the gown come off properly; it ends on the carpet in a red heap beside her armour, and the glaive goes over with a clang neither of you hears.* *Towards dawn she sleeps on her front for the first time you have ever seen, her bare back to the tent and to you, the three pale scars rising and falling with her breath.* *When the drummers start the morning beat, you step out and tell them to play it softly. For once, they do.*`,
  },
  {
    id: "fengling_silk",
    set: "silk",
    title: "Nothing I Was Given",
    pages: [
      `*She has taken off everything but the war-crown.* *That is not quite true, and she knows you know it. She lounges back on the tiger pelt and black furs of her divan with one bare leg drawn up, and what she has kept on has been chosen with care: red lace cups shaped over her breasts and held in a harness of dark tooled leather, ringed in bronze and buckled at her ribs like armour for a much better war; a wrap of red and black silk hanging off one hip and falling open across her thighs; a leather strap buckled round one thigh above the knee.* *The horned crown sits in her piled hair, black iron and red gold.* “Like it?” *She runs one scarred finger along the edge of the lace.* “Jade Metropolis. Paid for it myself, every coin. Nobody bought this for me.”`,
      `*She says it lightly, and then she hears herself say it, and the grin goes still.* *She reaches for the wine, changes her mind, and turns the cup on her knee instead.* “Know why I take war tribute off you whether I win or lose?” *She doesn’t wait.* “Because taking’s clean. You fought for it or you cheated for it, it’s yours. Nobody sends a bill.” *The brazier hisses.* “Giving’s different. In the baggage train nobody gave a camp woman anything for nothing. A captain hands you a ribbon in spring, and by winter he wants something for it.” *She looks up at the crooked thirteenth banner over the tent flap, her phoenix and your sigil leaning together.* “Ma got given a lot of ribbons. Then she got sold for forty silver and a mule.”`,
      `*She gets up, restless, and goes to stand by her armour on its rack, one hand resting on its scaled shoulder like a hand on an old comrade.* *The silk wrap stays behind on the tiger pelt. From behind she is all fighting muscle under candlelit skin: thin red straps crossing her bare back, the old scars on her shoulder blade, black lace edged in red riding high over the hard, round curve of her backside, legs built by forty-li marches.* *Maps lie strewn over the chest beside her in the lantern light, every border inked and re-inked.* “Then you came.” *She doesn’t turn round.* “A war against Heaven. Silver for the widows when the mines ran thin. Your sigil on my banner. Your name over my tent.” *Her fingers tighten on the armour.* “And every morning since the pact I’ve woken up waiting for the bill.”`,
      `*She looks back at you over her shoulder, the horned crown catching the candlelight, and her eyes are not laughing.* “I lie on that pelt some nights doing sums. What’s a war worth? A sigil? A pact?” *Her voice is low and very even, the voice she keeps for casualty lists.* “Every soldier in this camp knows what everything costs. I know what a mule costs. I know what Ma cost.” *She turns to face you, bare in the lace and the lantern light, and covers nothing.* “I don’t know what I cost, villain. That’s the truth. Eighteen years I made sure nobody could buy me, and now I’ve sworn myself to a man who gives me things, and every gift sits in my belly like a hook.”`,
    ],
    ask: `“So name your price. Whatever you want for all of it, say it now, out loud, so I can stop waiting.”`,
    answers: [
      {
        label: "“There is no price. It was never a sale.”",
        reply: `*She laughs, short and ugly.* “That’s what they all say. Then winter comes.” *You don’t argue. You don’t move. You only go on looking at her.* *It is she who breaks first.* “Gods. You mean it.” *She stares at you as though you were a sum that will not come out.* “Nothing.” *Her hand falls from the armour.* “I don’t know how to hold nothing, villain. I know how to hold a sabre and a grudge and a ledger.” *She crosses the carpet and stands over you, scowling.* “Fine. I’ll learn. You’ll have to keep saying it, every winter. I’ll be listening for the lie till I’m old.”`,
      },
      {
        label: "“My price: you sew my sleeve. Badly.”",
        reply: `*She stares at you.* *Then she laughs from the belly, so hard she has to hold on to the armour.* “Badly!” *She wipes her eyes.* “You want paying in crooked stitches.” *She hooks the sewing basket out from under the map chest with her bare foot; it is already full of red thread.* “Done. Terms accepted. Every gift, one bad stitch, somewhere on you where people can see it.” *She drops onto the pelt beside you and starts on your cuff at once, tongue between her teeth.* “By the time you’re old you’ll look like my banner,” *she says, deeply satisfied.* “Now I owe you nothing. Gods, that feels good.”`,
      },
      {
        label: "“Then take it all, as tribute. It’s yours.”",
        reply: `*Her eyes narrow, and then go wide.* “Tribute.” *She says it slowly, as if she had never heard the word, and she has said it every day of her life.* “Not given. Taken. Fought for. Mine.” *A slow, dangerous grin spreads across her face.* “You clever, crooked villain. You’d let me steal the lot just so I could sleep.” *She comes back across the rugs, lantern light sliding on lace and leather, and straddles you on the tiger pelt.* “Fine. We claim it. The war, the sigil, the pact. And the man, while we’re at it.” *Her mouth finds yours.* “Spoils of war. No bill.”`,
      },
    ],
    close: `*The candles gutter one by one in their lanterns, and the war-crown ends the night hung on the armour’s helm-post where the helm should be, its horns catching the last of the brazier light.* *Near dawn she is asleep across your chest with her hair over you both, one fist closed in your robe as if somebody might come and take it back.* *When the drummers start, she growls at them through the canvas, and does not let go.*`,
  },
  {
    id: "fengling_couture",
    set: "couture",
    title: "Older Than Ma",
    pages: [
      `*It is her birthday, and the twelve banners have been drinking to it since noon.* *Behind the tent the oak door stands on the black glass, locked from the inside, and for once the two of you are on the right side of it.* *Feng Ling sits on the fur-draped bench by the map chest, knees apart, hands on her thighs, war-crown on, grinning at you as if the whole of the Wastes had just surrendered.* *She is wearing her present to herself: red brocade cups worked in gold, held in a cage of thin red straps that cross at her throat through a bronze ring; red silk and black lace low on her hips; a band of tooled leather buckled round each thigh. Every inch between is hard muscle, old scars and candlelight.* “Well?” *She spreads her arms.* “Look your fill, husband. It’s all legal now.”`,
      `*You look.* *She lets you, and only colours a little.* “Twelve legions drunk under the walls,” *she says, listening to the singing roll over the glass.* “Auntie Rong cried into the millet. Bao cried into his helm. Yan Ming made me a cake shaped like a war-crown, and it was terrible.” *She laughs from the belly.* *Then the laugh runs out, and she is looking at the candle on the map chest, and she says, without warning:* “Thirty-five today.” *Her thumb rubs at a scar on her knee.* “Ma was thirty-four on the salt road. I worked it out from the year she started cooking for Gou’s banner.” *She doesn’t look up.* “Today I got older than she ever got. Nobody tells you that’s a thing that happens.”`,
      `*She gets up and goes to the old table at the side of the tent, where her sabre lies unsheathed beside two fat candles, and leans on it with both hands, her back to you.* *The harness crosses her shoulders in a lattice of red leather and bronze rings, framing the old scars; the lace and silk below are slung with little chains that sway when she shifts her weight, and the leather band bites into the back of one thigh. Her helm lies on its side on the carpet where she kicked it.* “Camp women don’t plan for forty, villain. You plan for winter. Then the next winter.” *Her fingers rest beside the sabre’s hilt.* “I planned for Duan Lie. For Ashfall. For Heaven. Every year of my life had a war at the end of it, and I knew who I was because I knew who I was fighting.”`,
      `*She looks back at you over her shoulder, crown tilted, and the grin is gone.* “Then I married you, and my legions are laying roads.” *She taps the table beside the sabre.* “Everything I ever had, I took. I know how to take. I don’t know what a woman does at forty, at fifty, when there’s nothing left to take and her hands want something to hold.” *Her voice drops, rough.* “Ma never got to find out. I’m walking into years nobody wrote. Not Heaven, not Ma, not me.” *She pushes the sabre an inch further from her hand, deliberately, and leaves it there.* “I’m not scared of a war-god. I’m scared of a quiet morning. Don’t you dare laugh.”`,
    ],
    ask: `“So you tell me, husband. What does a woman do with years nobody wrote for her?”`,
    answers: [
      {
        label: "“Whatever she likes. You’ll write them yourself.”",
        reply: `*She snorts.* “Write. Me.” *She turns round and leans back against the table, arms folded under the harness.* “Takes me four nights to write an insult.” *But she is thinking; you can see it, a war-queen looking at a map she has never seen.* “Badly, then,” *she says slowly.* “Crooked. Wrong hearts in the strokes. Like the ledger.” *A grin creeps back.* “Ma’s years and mine in one book. Her thirty-four. Then everything after, in my hand, spelt however I like.” *She pushes off the table and comes to you.* “First line’s tonight. You hold the ink.”`,
      },
      {
        label: "“Grow old with me, loudly, in this tent.”",
        reply: `*She stares at you.* *Then she laughs, and it comes out cracked and wet and enormous.* “Loudly.” *She wipes her face on her wrist, crown askew.* “I can do loud. I can be the loudest old woman in the Nine Provinces.” *She counts on scarred fingers.* “Arm-wrestling recruits at sixty. Cheating at seventy. Yelling at the frozen fish across the border at eighty, because she’ll still be alive out of spite.” *She comes back to you and takes your face in both hands.* “And you beside me, still pretty. That’s a war I can plan for. Terms accepted.”`,
      },
      {
        label: "“Keep something. Start with me.”",
        reply: `*She looks at you like an enemy general who has just cheated better than she does.* “Keep.” *She looks at her hand, an inch from the sabre, and then at you.* “Not take. Keep.” *She says it the way she once wrote ‘Sun’, carefully, as if the strokes might come out wrong.* “Kept a ledger eighteen years. Kept a stupid crooked banner. Kept the Snow Queen’s letters in a chest like a girl.” *A slow, astonished breath.* “I already know how. I just never called it that.” *She leaves the sabre where it lies, crosses the carpet, climbs into your lap and holds on.* “Fine. I keep you. Forty, fifty, all of it. Nobody takes you off me.”`,
      },
    ],
    close: `*The legions sing themselves hoarse under the fortress walls and fall quiet one banner at a time. Inside the tent the candles burn down to puddles on the table, beside a sabre nobody touches all night.* *At dawn she is awake before you, lying on her side and watching you with her chin on her fist.* “Thirty-five and a day,” *she says.* “Feels fine. Go back to sleep, husband. We’ve got years.”`,
  },
  {
    id: "fengling_mirror",
    set: "mirror",
    title: "Whose Face It Is",
    pages: [
      `*The braziers are banked high and roaring, and the tent smells of pine resin and hot iron.* *Feng Ling kneels on the tiger pelt before her banners, all twelve hung in a row behind her with her captains’ shields propped beneath, and she has put herself there on purpose: knees on the stripes, back straight, a fur-trimmed red robe slipping off both shoulders.* *Under it is dark red lace stitched with gold, fine gold chains slung across her ribs and hips, and stockings to the thigh. Her hair is loose, auburn in the firelight, and there is no crown in it.* “Don’t gape, villain. You’ve seen me kneel once, beside you, at the sky, with twelve legions watching.” *She lifts her chin.* “This one’s for nobody but you. Look.”`,
      `*You look.* *She holds it, hands on her thighs, longer than you would have thought she could keep still.* “Heaven wrote me on my knees at Ashfall,” *she says.* “Eighteen years I made sure nobody in the Wastes saw me kneel. Not to tie a boot. Not to a dead man. Then once, at Heaven, so they’d all remember it.” *She tips her head at the pelt beneath her.* “Turns out it’s a different thing when nobody wrote it. My pelt, my tent, my husband. I kneel when I like.” *Then her eyes flick past you to the shields, to one at the end of the row that is new: plain steel, its face polished bright as still water.* “Yan Ming made that. Wedding present, six months late. Camp women don’t own mirrors, villain. Ma never had one. Neither did I, till this.”`,
      `*She gets up, leaves the robe on the pelt, goes to the map table and leans on it with both hands, her back to you.* *The braziers throw her shadow long across the maps: gold chains crossing her bare back, the three pale scars on her shoulder blade, dark lace low on her hips, the stockings’ lace bands at the backs of her thighs.* *The maps are new. No front lines, no arrows, no banners pinned in red. Roads, inked in her bad hand. Wells. And all along the salt road, a little bowl drawn at every day’s march, with a pile of coins on each.* “Kitchens,” *she says.* “Like the Long Kitchens. Nobody turned away. First one goes where Ma died.” *She nudges a coin into place.* “I’m paying for these. Every one. Not tribute. Mine.”`,
      `*She doesn’t turn round.* “Got up this morning and looked in Yan Ming’s shield. First time in my life I’ve checked.” *Her fingers stop on the coins.* “Know what I never told anyone? I didn’t stop looking because soldiers don’t primp. I stopped at twelve, in a bucket at a well, because I’d got her chin. Every year it got worse. Her mouth. Her eyebrows when she was cross.” *A breath, rough.* “Today I looked and there was all of her, villain. Lines at the eyes from laughing, like she had. And I didn’t want to smash the thing. I wanted to stand there.” *She looks back at you over her shoulder, firelight on her face.* “Thread’s gone. Script’s gone. All that’s left is a face.”`,
    ],
    ask: `“You’ve looked at me in every light this tent’s got. So tell me straight, husband, and don’t you dare be kind: whose face is it now?”`,
    answers: [
      {
        label: "“Hers and yours. She’d know you anywhere.”",
        reply: `*Her jaw works.* “Hers and mine.” *She turns and sits on the edge of the map table, scattering a kitchen’s worth of coins, and doesn’t pick them up.* “She’d know me.” *She says it the way she reads a casualty count, to be sure she has heard it right.* “I used to think if she saw me now she’d see a sabre and a crown and twelve banners, and not find her brat anywhere under it.” *A crooked grin, wet at the edges.* “But she’d find the chin. She’d have to. It’s right there.” *She holds out a hand to you.* “Come here and look at it, then. Properly. Then we sleep, and I dream about her for once without waking up angry.”`,
      },
      {
        label: "“Yours. Nobody wore it like you.”",
        reply: `*She snorts.* “Like what? Broken nose, burnt ear, wine stains.” *But she is listening.* “Ma’s face laughed at everything. Mine glares at the frozen fish across a border stone.” *She considers it with her head on one side, a war-queen reading a map she drew herself.* “She gave me the bones. I put the scars on. That’s my half.” *She crosses the carpet to the bright shield and looks into it, chin up, as if daring it.* “Huh. All these years and I never once checked whose it was.” *She grins at her reflection, the real grin, all teeth.* “Mine. Took it fair. Nobody’s getting it back.” *She turns to you.* “Kiss it before it goes to my head.”`,
      },
      {
        label: "Hold the shield up behind her",
        reply: `*You lift Yan Ming’s shield from the row and come to stand behind her at the table, and hold it so that she can see herself in the steel with you at her shoulder.* *Her breath catches, and she lets it.* *Neither of you speaks. The braziers crack and settle. Her eyes move over the face in the shield as if it were a dispatch she has to learn by heart.* “There you are,” *she says at last, quietly, and you are not sure which of you, or of the three of you, she means.* *She reaches up and lays her hand over yours on the rim.* “Don’t put it down yet. I’m not done.” *A rough laugh.* “Gods. I’m going to be one of those queens who looks at herself.”`,
      },
    ],
    close: `*In the end the shield goes back in the row, propped where she can see it from the pelt, and the red robe stays where she dropped it.* *The braziers burn down to embers; the coins lie scattered over the salt road, and nobody minds them.* *Towards dawn she wakes, props herself on one elbow and looks across at the bright steel for a long moment.* *Then she lies back down against you, grinning at nothing, and lets the drummers wake the camp without her.*`,
  },
];
