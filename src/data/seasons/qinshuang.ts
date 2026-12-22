import type { SeasonWriting } from "./types";

/** Qin Shuang’s seasons. */
export const SEASONS_QINSHUANG: SeasonWriting = {
  id: "qinshuang",
  turn: {
    winter: `“Snow!” *She kicks a drift off the arena wall.* “Back home this is duel season. The ice is thick enough to fight on by now.” *She points her sabre at you.* “No ice here. Fine. Sand will do. You, me, first snow, first touch to the sleeve wins. Don’t make that face. It’s tradition. I just decided.”`,
    spring: `*Thunder grumbles somewhere past the ridge and her head comes up like a hound’s.* “Hear that? First storm of the year.” *She is grinning, and her knuckles are white on the hilt.* “Spring storms are the best for sparring. Wet sand, no footing, everyone slips.” *She chews her lip.* “Not me. I’ve stopped slipping. Mostly. Come and check.”`,
    summer: `“It’s too hot for armour.” *She is wearing it anyway, sweating, and furious about it.* “Frostveil’s summer lasts twenty days. Your mountain is a forge.” *She shoves a skewer at you.* “Spicy. If I suffer, you suffer. Then we spar by the waterfall.” *A glare.* “That’s not an invitation. It’s a challenge. Same thing. Shut up.”`,
    autumn: `*She is oiling her sabre on the arena steps while red leaves blow across the sand.* “Autumn’s for blades. Clean the steel, mend the straps, get ready for the long cold.” *She squints up at you.* “You look ready. That’s annoying.” *A pause, and a flush.* “That was a compliment. Don’t make it a thing.”`,
  },
  outfits: {
    winter2:
      "A storm-blue padded battle coat with black leather bracers and a high collar, sabre at her hip, snow on her shoulders, standing on a frozen river beneath a grey sky.",
    spring:
      "A short storm-blue sparring jacket over black leggings and wrapped boots, a silver sash stitched with lightning, hair in a high tail, on wet arena sand with blossom blowing past.",
    spring2:
      "A black oilskin rain cloak flung open over her storm leathers, hood down, rain streaming off her face, grinning up at a thundercloud from the Martial Arena roof.",
    summer2:
      "A sleeveless black training vest and loose storm-grey trousers rolled to the knee, bare scarred arms, sabre slung across her shoulders, barefoot beside a sunlit waterfall.",
    autumn:
      "A dark violet riding coat with silver buttons, black breeches and tall boots, a red maple leaf tucked in her collar, eating a skewer at an autumn market stall.",
    autumn2:
      "Polished black-and-silver ceremonial duelling armour with a storm-blue half-cape, her sabre held upright before her face, alone on the Martial Arena under a harvest moon.",
  },
  festival: {
    title: "Blade Lanterns on the Ice",
    painting:
      "Night on a frozen river below a Frostveil clan hold: Qin Shuang in storm-black leather kneels beside the Sovereign, sabre in hand, before a lantern she has carved from clear river ice, paper sky lanterns rising from the ice all around.",
    pages: [
      `*The river below the Qin clan hold never thaws, not even in the twenty days the north calls summer, and tonight its ice is crowded.* *Skewer stalls smoke along the bank. Children skid between braziers. Every Qin old enough to hold a blade is kneeling on the river with a block of clear ice in front of them.* *Qin Shuang tows you through the crowd by the wrist like a captured banner.* “Rules,” *she says.* “You carve your own lantern with your own blade. No chisels. Chisels are for cowards and uncles.” *She drops you beside an empty block, kneels at the next one and draws her sabre with a hiss.* “If it holds, you light a sky lantern from it. If it cracks, you don’t.” *She glares at the ice.* “Don’t talk to me for a bit.”`,
      `*She doesn’t carve at once. She just looks at the block, sabre loose in her hand.* “Twelve years,” *she says, low.* “Twelve years I’ve knelt on this river. Every year the last cut cracks it. Every year. The aunties pat my head and give me a skewer and say ‘next year, little thunder’.” *Her jaw sets.* “Haoran’s never cracked one. Not once.” *She breathes out, rolls her shoulders, and cuts.* *The sabre moves faster than the eye: the walls, the window, the hollow where the candle sits. You watch the ice, and somewhere on the last stroke you feel the world lean, very slightly, the way it leans in a fight.* *You say one word: “Left.”* *Her blade turns left without her thinking. The ice rings like a struck bell. It holds.*`,
      `*She sits back on her heels and stares at it.* *A clean little lantern of river ice, walls thin as paper, not one hairline in it.* “It held.” *She touches it with one finger, as if it might bite.* “It held. It held!” *She lights the candle inside with hands that are shaking, and the ice blazes from within like a captured star.* *All along the river, heads turn. An aunt at the next block drops her skewer.* “Don’t look at me!” *Qin Shuang bellows at the entire clan, scarlet to the ears.* “It’s just ice!” *Then she grabs a paper sky lantern from the stall, lights its wick from her own flame, the first flame she has ever had to give it, and holds it out between you, the paper swelling with heat, tugging at her fingers.*`,
    ],
    ask: "“Everyone shouts their wish when they let go. Loud, so Heaven can’t pretend it didn’t hear. Go on. What’s yours? Shout it.”",
    wishes: [
      {
        label: "That Cloudpeak’s coffers overflow",
        reply: `“Ha! Good. Rich sect, good steel. Good steel, no cracked blades.” *She turns and bellows it at the sky herself, twice as loud as you did, so that a flock of snow-finches bursts off the bank.* “COFFERS!” *She looks back, breathless and pleased.* “There. Now it counts double. Heaven hates me, but it can’t ignore volume.” *She nudges your shoulder with hers.* “When the treasury’s full you’re buying the skewers. All of them. That’s the rule.”`,
      },
      {
        label: "To face Heaven’s blade and never flinch",
        reply: `*She goes quiet, which for her is a long way to go.* “That’s a duellist’s wish.” *She watches the lantern rise.* “You already don’t flinch. I’ve watched. I watch you a lot.” *A flush.* “For tactics.” *She clears her throat.* “But nobody’s too good to train. Next storm, we stand on the arena roof and let it come at us, and whoever twitches first buys supper.” *Her grin flashes.* “I’m going to win that one. I’ve been practising on thunder since I was seven.”`,
      },
      {
        label: "That her blade never breaks on cue again",
        reply: `*She opens her mouth. Shuts it. Goes red from collar to hairline and says nothing at all for several breaths.* “That doesn’t count,” *she manages.* “You can’t wish for me. It’s my lantern.” *She looks down at the little ice lantern, still burning, still whole, and her voice drops.* “…Fine. It counts.” *She shoves your arm, hard.* “Don’t do that again without warning. I didn’t have a guard up.”`,
      },
    ],
    close: `*The ice lantern burns until the candle drowns, and it never cracks.* *On the bank she presses something rough into your hand: a lantern the size of a fist, carved from black thunder-wood with her sabre, a crooked lightning bolt cut into one side.* “Ice melts,” *she mutters.* “That won’t. Made it last night. In case.” *She stalks off to buy skewers before you can see her face.*`,
    keepsake: {
      name: "Qin Shuang’s Thunder-Wood Lantern",
      desc: "A fist-sized lantern hacked from lightning-struck thunder-wood with a sabre, every cut deep and impatient. A crooked bolt is carved in one side. It smells faintly of storms when lit.",
      icon: "A small rough-cut lantern of dark scorched wood, a jagged lightning bolt carved into its side, a warm glow inside.",
    },
  },
  boudoir: {
    winter: [
      "A black wolf pelt thrown open over bare shoulders, a steel-grey lace bralette and high-cut briefs beneath, sitting cross-legged by a brazier with her sabre across her knees, snow beyond the door.",
      "A short violet-black lace chemise slit to the hip and thigh-high grey wool stockings, kneeling on a bearskin before a roaring hearth, the lightning-shaped scar showing down her bared back, snow at the shutters.",
    ],
    spring: [
      "A soaked white cotton shirt hanging open and clinging over a scarlet lace bralette and high-cut briefs, barefoot on rain-drenched arena sand at night, face tipped up to a thundering spring sky.",
      "A storm-blue lace dudou stitched with silver lightning and matching briefs, tied low to bare her scar, a rain-spattered silk robe at her elbows, lying on her stomach on a quilt by a window open on a spring storm.",
    ],
    summer: [
      "A pale blue lace bandeau and high-cut briefs trimmed in black leather, a sheer silk wrap floating loose at her hips, waist-deep in a moonlit waterfall pool, spray beading on her shoulders, fireflies over the rocks.",
      "A lilac lace slip on bowstring straps clinging in the heat, bare legs, sprawled on a cool bamboo mat by an open window at night, a palm fan, half a cold melon and her sabre beside her.",
    ],
    autumn: [
      "A bronze lace bustier buckled in silver like harness and high-cut lace briefs, an open russet brocade robe off her shoulders, sitting on her bunk oiling her sabre by lamplight, red maple leaves on the floor.",
      "A black lace bodice laced up the front, sheer storm-blue stockings and a maple-red shawl at her elbows, perched on the moonlit Martial Arena roof in a gusting autumn wind, sabre propped beside her.",
    ],
  },
  nights: {
    winter: {
      title: "A Clean Page",
      pages: [
        `*Her quarters beside the Martial Arena smell of steel oil and charcoal. The door is propped open to the snow, because she says the room is stifling, and it is freezing.* *Qin Shuang sits cross-legged by the brazier with a black wolf pelt thrown over her bare shoulders and nothing beneath it but a steel-grey lace bralette and high-cut briefs. Her sabre lies across her knees. On top of the sabre, a notebook.* “Year’s end,” *she says, without looking up.* “Back home, everyone settles the old year with one duel. Loser carries the winner’s sabre up to the ancestral shrine. In the snow. Barefoot.” *She flicks a coal back into the brazier with her bare fingers.* “I carried Haoran’s twelve times. I know every stone on that path by the soles of my feet.”`,
        `*She holds up the notebook. Its cover is cracked and sewn and cracked again.* “Every winter I start a new one. Tally of the year. Wins, losses, accidents.” *She thumbs the old one open beside it: page after page of furious little strokes, and next to most of them, in a child’s hand, then a girl’s, then a woman’s, a single word. ‘Ice.’ ‘Wind.’ ‘Blade.’ ‘Bootlace.’* “Kept score my whole life. Against Haoran. Against Ruoxi. Against you.” *A sideways glare.* “You’re winning, by the way. Don’t gloat.” *Then she opens the new one. Clean. Not one stroke.* *She stares at it as if it were an opponent she cannot read.* “It’s the first winter I don’t know what to write.”`,
        `*Without warning she shrugs the wolf pelt off.* “I can’t think in this. The thunder made me a furnace. Snow melts on me.” *She gets up, goes behind the screen, and swears at a buckle.* *When she comes out she wears a short sleeveless chemise of violet-black lace, slit to the hip, and grey wool stockings to the thigh, and she drops to her knees on the bearskin in front of the hearth in the inner room, where the fire is roaring.* *She sits with her back half turned to you, and the lightning scar runs down her bare spine in pale branches, and the firelight moves over it.* “Healers said it would fade.” *She doesn’t touch it.* “It didn’t. Sit there. No. Closer. You’re letting the cold in.”`,
        `*She sets the clean notebook on the bearskin between you and looks at it, not at you.* “Rivals I understand. You fight, you count, you know where you stand.” *Her ears are going red.* “The other thing. The thing we… this.” *She gestures, violently, at the room, the fire, you, herself.* “There’s no score in it. Nobody wins. I lie there afterwards and I don’t know if I won or lost, and I don’t care, and that frightens me more than Haoran ever did.” *She scowls at nothing.* “Back home, a girl who stops keeping score has given up. That’s what they’d say. She’s gone soft.” *She finally looks at you, jaw set.* “I haven’t gone soft. I just don’t know what I am, if I’m not counting.”`,
      ],
      ask: "“So tell me straight. No feints. If I stop keeping score with you, what am I?”",
      answers: [
        {
          label: "My woman, who still beats me some mornings",
          reply: `*She opens her mouth to object, and nothing comes out.* *She tries again.* “Your…” *She can’t say it. She goes silent and scarlet and stares at the fire, and her hand creeps out across the bearskin and closes on yours, very hard, like a grip on a hilt.* “Some mornings,” *she manages at last.* “Most mornings. I’m going to beat you most mornings.” *A long breath.* “Fine. That. I can be that. It’s not soft. It’s just… a different stance.” *She leans her hot shoulder into yours and doesn’t let go of your hand.*`,
        },
        {
          label: "Keep score; you intend to keep winning",
          reply: `*Her head snaps round.* “Oh, you’re on.” *She snatches up the clean notebook and a stick of charcoal from the hearth and draws a stroke on the first page, so hard it nearly tears.* “That’s me. For winning the argument.” *You point out that she lost it.* “It doesn’t count!” *She is grinning now, fierce and bright, and she climbs into your lap with the notebook still in one hand.* “New rules. New year. Everything counts. Kisses count.” *She kisses you, hard.* “That’s two.” *A pause.* “…That one might be yours. I’ll review it.”`,
        },
        {
          label: "Keep a different tally: good days",
          reply: `*She frowns.* “Good days.” *She turns the clean notebook over in her hands, as if looking for the trick in it.* “Not wins. Just… days that were good.” *You tell her that a duellist who only counts fights will always find one, and that she has earned a book with something else in it.* *She chews her lip like it owes her money. Then she takes the charcoal and draws one careful stroke on the first page, and writes beside it, in her square, impatient hand: ‘Fire. Him.’* “There.” *Her voice cracks a little.* “That one’s mine. I won that one.”`,
        },
      ],
      close: `*The fire burns down. She does not let you close the door to the snow, and she does not let you move away from her either, and somewhere in the night she stops arguing about both.* *At dawn the clean notebook lies on the bearskin with one mark in it. She is asleep across your chest, hot as a forge, and the snow that blew in over the threshold has melted to the very edge of her.*`,
    },
    spring: {
      title: "First Thunder",
      pages: [
        `*Rain has been falling on Cloudpeak since dusk, warm and heavy, the first real storm of the spring, and the thunder hasn’t come yet.* *You find her alone in the middle of the Martial Arena in the dark, barefoot on the drowned sand, in a white cotton shirt hanging open and soaked through until it is no better than a shadow, over a scarlet lace bralette and high-cut briefs, and nothing else.* *She has no sabre. Her fists are clenched at her sides and her face is tipped up to the cloud.* “Go back in,” *she says, without looking round.* “No. Stay. Stand there. Not too close.” *Rain runs off her chin.* “It’s coming. I can feel it in my teeth.”`,
        `“I was seven. First day of the waking insects. Spring.” *Her voice is flat, the way it goes when she is holding something down.* “Clear sky. I was doing forms in the yard. Everyone else heard thunder. I felt it.” *She rolls one shoulder.* “Woke up three days later with this down my back and a sabre arm nobody could match. Everyone said Heaven chose me.” *A hard little laugh.* “Heaven threw a rock at a little girl and missed killing her.” *Then it comes: the first thunder of the year, splitting the sky right over the ridge, so loud the arena walls hum.* *She flinches. Just once. A tiny jolt of the shoulders, the head ducking a finger’s width.* *Then she straightens, and plants her feet, and roars at the sky like a duellist.*`,
        `*Afterwards, dripping, she drags you inside by the sleeve and slams the door on the storm and then immediately throws the window open again.* “Don’t close it. I want to hear it.” *She goes behind the screen and peels the wet shirt off with a sound of disgust.* *When she comes out she wears a storm-blue lace dudou stitched with silver lightning and briefs of the same lace, a silk robe pushed down to her elbows, the dudou’s ties knotted low at the back, so low that the whole scar is bared, branch by pale branch.* *She drops onto her stomach on the quilt beside the open window, chin on her fists, and watches the lightning walk across the far peaks.* “Healers said it would fade.” *She glances back at you.* “You can look. You’re allowed. You’re the only one who’s allowed.”`,
        `*Thunder again, further off. This time she doesn’t flinch, but she goes very still.* “You saw.” *It isn’t a question.* “Once a year. First thunder. I flinch. Just once. Fourteen years, and nobody’s seen it but you.” *Her fists tighten under her chin.* “So every year I go out and stand in it. Daring it. If I stand in it I’m not hiding from it. That’s how it works. That’s how everything works.” *She is quiet.* *Rain gusts in at the window and spatters her bare shoulders, and she lets it.* “Only lately I don’t want to go out. Lately I want to stay in. With you. And I don’t know if that’s growing up or giving in.”`,
      ],
      ask: "“Next spring, when it comes. Should I go out and stand in it again? Or stay in here, with you, and let it shout?”",
      answers: [
        {
          label: "Go out; you’ll stand in it beside her",
          reply: `“Beside me.” *She turns her head on her fists to look at you.* “Not behind. Not telling me to come in.” *You tell her that a woman who dares the sky every spring should not have to do it alone, and that you are fairly sure the thunder will think twice with both of you in the yard.* *She laughs, short and surprised.* “It’ll take one look at you and go and bother somebody else.” *She reaches back and finds your hand on the quilt.* “Deal. Next year, both of us. And if I flinch, you don’t say anything. You just stand closer.”`,
        },
        {
          label: "Stay in; give the thunder something to envy",
          reply: `*Her ears go scarlet so fast you can see it by lightning.* “Envy.” *She buries her face in her fists.* “You can’t just say that.” *Thunder rolls over the roof, and she lifts her head, and there is something new in her expression, slow and dangerous.* “…Fine. Let it shout. Let it shout at a closed door for once.” *She rolls onto her back on the quilt, the dudou’s low ties loosening, and looks up at you upside down.* “But I’m leaving the window open. I want it to know exactly what it isn’t invited to.”`,
        },
        {
          label: "Ask what the girl of seven would want",
          reply: `*She drums her fingers on her sabre’s hilt, watching the storm.* “She’d want to be inside.” *It comes out rough.* “She was cold, and she was frightened, and she wanted her mother, and they all stood round her saying ‘chosen’ and ‘blessed’ and nobody picked her up.” *She wipes her face with the back of her wrist and pretends it’s rain.* “Fourteen years I’ve been going out there to prove she wasn’t scared. She was scared. She was seven.” *A shaky breath.* “Next spring I’ll stay in. For her. Not because I’m soft. Because somebody should have picked her up.”`,
        },
      ],
      close: `*The storm walks away north over the peaks, grumbling, and she watches it go with her chin on your arm.* *She does not close the window. Rain blows in and wets the edge of the quilt, and neither of you moves to stop it.* *At first light the arena sand outside is smooth and drowned, without a single footprint, and she sleeps on as the last thunder fades, through every rumble, without once flinching.*`,
    },
    summer: {
      title: "Deep Water",
      pages: [
        `*It is too hot to sleep and too hot to spar, and Qin Shuang has been in a temper since noon.* *At midnight she drags you up the goat track behind the arena to the pool beneath the little waterfall, where the moon lies broken on the water.* *She wades in, wearing a pale blue lace bandeau and high-cut briefs trimmed in black leather, a sheer silk wrap loose at her hips, until the water is at her waist, and stops.* *She does not go any further.* *Spray beads on her shoulders and her hair is plastered flat, and she stands there with her arms folded as if the pool had insulted her.* “This is fine,” *she announces.* “This is a good depth. This is a tactical depth. You can come in. Don’t splash.”`,
        `*You go further in. She doesn’t follow.* *After a while she says, to the waterfall,* “I can’t swim.” *You wait.* “Frostveil lake thaws twenty days a year. All the clan children learn. Haoran learned in one afternoon. Floated like a duck.” *Her jaw works.* “I sank. Every time. The thunder in my blood fizzes in water. It makes the fish come up dead.” *A furious glance.* “I’ve been coming up here every night this summer. On my own. Practising. Sinking.” *She points at you.* “Nobody knows. If Ying Xue finds out I’ll have to kill her, and then I’ll have to kill myself, because she’s my friend.” *You hold out your hands. She glares at them. Then, very slowly, she lies back into them, rigid as a plank, and for three heartbeats, she floats.*`,
        `*Later, in her quarters, she lies sprawled on the cool bamboo mat by the open window, in a lilac lace slip with straps no thicker than bowstrings. The heat has made the lace cling.* *Half a cold melon sits on the floor beside her, and her sabre, because she doesn’t go anywhere without it, not even to bed.* *She eats melon with a knife, off the blade, and spits the seeds out of the window with great accuracy.* “Three heartbeats,” *she says, for the fourth time.* “Three. That’s a record.” *She points the melon knife at you.* “Next week, five. By the end of summer I’ll swim the pool. By next summer I’ll swim the lake back home, in front of all of them, and not tell anybody I couldn’t.”`,
        `*Then the triumph goes out of her, slowly, like a fire banking.* *She sets the knife down.* “Everything came easy to him. Sabre, swimming, people. Luck carried him everywhere and he never even noticed he was being carried.” *She turns her face against the cool mat.* “Me, I fight for every inch. Every form. Every stroke. Every word I say to you, I have to fight my own mouth for it.” *She is quiet.* “You’re like him in one way. Everything comes easy to you. Not luck. You’re just… good. At everything. Except the flute, Xiu Yin says.” *She doesn’t look at you.* “And I’m the one splashing in the shallows. Doesn’t that get boring? Watching someone work that hard for things you just do?”`,
      ],
      ask: "“Tell me the truth. Does it bother you, that I have to fight for everything that comes easy to everybody else?”",
      answers: [
        {
          label: "It’s what you love to watch",
          reply: `*She lifts her head off the mat.* “Watch.” *You tell her that there is nothing on this mountain you would rather watch than Qin Shuang refusing to sink: the jaw, the glare, the three heartbeats she fought for and will make five.* *She stares at you. Her mouth opens and closes.* “That’s not…” *She goes red to the collarbone and buries her face in her arms.* “You can’t just say that while I’ve got melon on my chin.” *A muffled pause.* “…Say it again. Slower. I wasn’t ready.”`,
        },
        {
          label: "Nothing easy is worth having; you worked for her",
          reply: `“For me.” *She sits up so fast she nearly upsets the melon.* “You did not work for me. I fell on you. Like a roof.” *You remind her of the first duel on the gate arch, the thirty exchanges, the loose stone, the hundred spars since, and the night she arrived soaked at your door, which you also had to earn.* *She opens her mouth to argue and finds she cannot.* “…Fine. You worked.” *A slow, wolfish grin.* “Good. Hard work’s the only kind that counts. Come here and keep working.”`,
        },
        {
          label: "Luck makes things easy; work makes them yours",
          reply: `*She turns that over, the way she turns a blade to check the edge.* “Luck makes it easy. Work makes it mine.” *She looks down at her calloused hands.* “Haoran floated in one afternoon. He doesn’t even know how. If the luck went, he’d sink like I did.” *Her fingers curl.* “Me, I’ll know every stroke. I’ll know why I float. Nobody can take it off me, because nobody gave it to me.” *She lies back on the mat, and something in her face settles.* “Huh. That’s… that’s good. I’m going to write that on the arena wall. Without your name.”`,
        },
      ],
      close: `*She falls asleep mid-sentence, explaining how she will swim the lake at home, one hand still on her sabre and the other in yours.* *The melon is warm by morning. The waterfall runs on, up the goat track in the dark.* *At dawn she is already gone, and when you climb to the pool you find her in it, alone, scowling at the sky, floating: four heartbeats, five.*`,
    },
    autumn: {
      title: "The First Snow Home",
      pages: [
        `*An autumn wind is rattling the shutters of her quarters, and red maple leaves have blown in under the door and lie across the floor like dropped tallies.* *Qin Shuang sits on her bunk in a bronze lace bustier buckled in silver like a harness, high-cut lace briefs and an open russet brocade robe off her shoulders, oiling her sabre by lamplight.* *She has been oiling the same hand-span of blade for a long time.* *A letter lies open on the blanket beside her, sealed with the Qin clan’s thunder-crest.* “Elders,” *she says, before you can ask.* “They want me home for the first snow. Big feast. The whole hold. They’re very proud of me now.” *Her mouth twists.* “Now that I’ve got a famous sabre and a famous… whatever you are.”`,
        `*She sets the sabre down across her knees.* “I miss it.” *It comes out as if it has been dragged.* “I hate that I miss it. The first snow up there comes all at once, in a night. You go to bed in autumn and wake up in winter. Everybody runs out into the yard in their bare feet and screams.” *A small, unwilling smile.* “The forges go all night. The whole hold smells of hot iron and pine sap and mutton fat. Auntie Hu makes skewers so spicy you can’t feel your face.” *The smile goes.* “And then you walk into the hall, and they look at you, and you’re the whetstone again. Doesn’t matter what you’ve won. You walk through that door and you’re twelve.”`,
        `*Abruptly she gets up.* “Wait there.” *She disappears behind the screen, and there is a great deal of furious rustling and a muttered “Ying Xue said” and then “shut up” to no one at all.* *When she comes out she is wearing a bodice of black lace laced up the front, sheer stockings of storm blue, a maple-red shawl at her elbows, and an expression daring you to say one word.* *You don’t.* *She grabs your hand, drags you out and up the ladder onto the arena roof, and sits on the ridge tiles in the gusting wind with her sabre propped beside her, looking north.* *The moon is huge and cold. Somewhere past all those ridges is the hold.* “There,” *she says.* “Can’t see it. But it’s there.”`,
        `*The wind tugs at the laces. She doesn’t notice, or pretends not to.* “I want to go,” *she says.* “For the first snow. I want to run out in the yard barefoot and scream. I want Auntie Hu’s skewers.” *Her jaw sets.* “And I want you there. Beside me. When I walk into that hall.” *Her fingers drum on the hilt.* “But they’ll ask. They’ll all ask what you are to me. Haoran’s mother will ask in front of everyone, in that voice.” *She stares hard at the north.* “And I’ll go red and say nothing, because I can’t say it. I’ve never been able to say it. Not even to you.” *A gust nearly takes her hair ribbon.* “So I’ll lose. At home. In front of all of them. Again.”`,
      ],
      ask: "“If I go home for the first snow, will you come? And when they ask what you are to me… say it for me. I can’t.”",
      answers: [
        {
          label: "Say it plainly: you are hers",
          reply: `*She jerks round to look at you.* *You say it again, plainly, the way you would say it in that hall: that you are hers, and she is yours, and anyone who wants to make a joke of it can step into the yard.* *She doesn’t go red. She goes white, then pink, then her eyes fill, which is much worse.* “Just like that.” *Her voice cracks.* “You just say it. Like it’s easy.” *She grabs your collar, pulls you in and presses her forehead hard against yours.* “Say it exactly like that. In the hall. And I’ll stand next to you and nod. Nodding I can do.”`,
        },
        {
          label: "You’ll beat every Qin in the yard",
          reply: `*She bursts out laughing so hard she nearly slides off the roof, and you have to catch her by the laces.* “Every Qin. Every one?” *She is wiping her eyes.* “Uncle Bao’s seven foot tall. Auntie Hu fights with a cleaver.” *You tell her that by the end of the first snow there will be nobody in the hold who needs to ask what you are, because they will all have tried to find out.* *Her grin turns fierce.* “Oh, they’ll hate you. They’ll love you. That’s how it works up there.” *She leans back against you in the wind.* “And I’ll stand by the yard wall and keep score. Out loud.”`,
        },
        {
          label: "Let them see it, not hear it",
          reply: `*She frowns.* “See it.” *You tell her the elders have heard a great many words in their lives and believed very few, but they have eyes, and they will see her walk into that hall unafraid, with you beside her, and no one ever talks a duellist out of what they saw with their own eyes.* *She is quiet for a while, watching the north.* “Don’t say anything. Just walk in. Like it’s ours.” *Slowly she nods.* “That’s a stance. That I can do.” *She takes your hand, and doesn’t hide it, though there is no one on the roof to hide it from.*`,
        },
      ],
      close: `*The wind drops near midnight, and the cold comes down sharp and clear, and she says it smells like snow.* *She doesn’t let you climb down. She pulls your outer robe round you both on the ridge tiles, sabre across her knees, and talks about the hold until her voice goes slow.* *At dawn there is frost on every roof of Cloudpeak, and a letter on her bunk, answered, in her square impatient hand: ‘Coming. Bringing him.’*`,
    },
  },
};
