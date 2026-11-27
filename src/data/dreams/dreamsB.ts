// "Her dream", part B: Bai Ruoxi, Gu Qingcheng, Su Tang and Ming Yue (sect women). See ./types for the contract.
import type { Dream } from "./types";

export const DREAMS_B: Record<string, Dream> = {
  // ===================================================================================
  // BAI RUOXI: an open ring where nobody is asked their clan and nobody is let win
  // ===================================================================================
  ruoxi: {
    title: "The Ring Where No One Is Let Win",
    goal: "To open a ring below Cloudpeak where anyone, clanless or highborn, is judged by strength alone, and every loss is chalked with honour.",
    opening:
      "*The morning after she gives you the manual, Ruoxi is not in the arena. You find her on its lower terrace, where the road from the Nine Provinces climbs to your gate, drawing a circle in the dirt with the butt of her glaive.* “Thirty paces across.” *She does not look up.* “When I walked south, every master on the road asked the same thing first. Whose disciple? Which clan? Half would not fight a clanless girl. The other half let me win, to be rid of me.” *She closes the circle.* “I want a ring here. Open to anyone. Farm girls, exiles, heirs. No names asked. Nobody let win. And every loss goes on a wall in chalk, with honour, because that is lesson one.” *She finally looks at you.* “Build it with me. That is not a request. It is…” *a pause* “…a request.”",
    steps: [
      {
        title: "Iron for the Ring's Edge",
        ask: "Ore, spirit copper or cold iron: the ring's rim must take a hundred falls a day without cracking.",
        need: { kind: "materials", category: "Ore" },
        scene:
          "*You carry the ore down to the terrace in two heavy sacks, and the forge-hands melt it into a band of dark iron sunk flush with the earth, thirty paces round.* *When it has cooled, Ruoxi walks the whole circle on it, heel to toe, counting.* “Ninety-four steps. Good.” *Then she turns.* “Throw me.” *You ask whether she means at the rim. She means at the rim.* “If it cracks under me, it cracks under a challenger. Better me.” *You throw her, and not gently; she would know. She hits the iron shoulder first, rolls, and comes up grinning, which you have seen perhaps four times in your life.* “Not a mark on it.” *She glances at her shoulder.* “On the iron. I will have a bruise. Fair trade.” *She crouches and runs her palm along the band, and her voice drops.* “The Bai ring in Frostveil was rimmed in white jade. You had to be a Bai to step over it.” *She stands.* “Anyone steps over this one. Iron does not ask your name.” *She chalks a single mark on the nearest boulder.* “Day one of the ring. Count it with me.”",
      },
      {
        title: "Benches for the Watchers",
        ask: "Raise the Martial Arena: its terraces must seat everyone who climbs the road to watch the open ring.",
        need: { kind: "building", id: "martial_arena" },
        scene:
          "*The new terraces rise in tiers above the iron ring, pale stone still dusty from the masons. Ruoxi does not admire them. She inspects them.* “Sit.” *You sit.* “Can you see the whole ring?” *You can.* “Next seat.” *You move along. She makes you try every bench on the first tier, then the second, frowning at sightlines like an enemy formation, until the sun is low and you have sat in two hundred and eleven seats.* “All good.” *She sits beside you on the top tier at last, glaive across her knees, and is quiet a long time.* “On the road I fought in empty courtyards. Forty masters. Nobody watched. When I won, nobody saw. When I lost, nobody saw either, so it did not count as learning. It counted as nothing.” *She looks down at the ring.* “Here they will watch a clanless girl win. Or lose well. Both are worth watching.” *Her shoulder comes to rest against yours, very slightly.* “Seat forty, second tier. The view is best. That one is yours. Nobody else sits in it.”",
      },
      {
        title: "Notices on Every Road",
        ask: "Spirit Stones for couriers and notice-boards: every town on every road must hear that the ring is open.",
        need: { kind: "stones" },
        scene:
          "*She writes the notices herself, at your desk, in square blunt characters that look like they could stop a charge.* ‘OPEN RING. CLOUDPEAK. ANYONE. NO NAMES ASKED. NOBODY LET WIN.’ *She holds one up.* “Eleven words.” *You suggest a twelfth: ‘Meals provided.’ She stares at you.* “This is a ring. Not an inn.” *You point out that half the people she wants are hungry, and that a hungry fighter loses to his stomach before his opponent.* *She thinks about it as if you had feinted left.* “...Twelve words.” *She writes it on every one, scowling.* *The couriers carry forty notices out by dawn, to Qingyun, the river towns, the far passes, the northern road.* *When they are gone she sits with one last sheet, already folded, and does not hand it to anyone.* “Frostveil,” *she says at last.* “The children's practice yard. Where I learned to fall.” *She gives it to the last courier unsigned.* “They will know whose hand it is. Let them decide whether to come.”",
      },
      {
        title: "The Wall Before the Ring",
        ask: "Only your evenings. She is chalking the first losses on the honour wall, and she wants you holding the lamp.",
        need: { kind: "time" },
        scene:
          "*Beside the ring stands a new wall of smooth grey slate, taller than a man and blank. For three evenings you hold the lamp while Ruoxi fills its first rows.* *Her own losses go up first. Forty-eight to you, the old marks from the arena wall, each one copied with care.* “These are not shameful,” *she says, chalking.* “Every one taught me something. If I hide them, the wall is a liar.” *Then seven more, in a separate row.* “A northern rival. Fourteen duels. These are her seven.” *She looks at them sourly.* “I will tell her they are up. She will be insufferable.” *On the third evening she holds the chalk out to you.* *You ask what you have lost.* “To me. Cleanly. Four times.” *She waits.* “The wall does not lie. Chalk them.” *You chalk them, under the whole sect's gaze from the gate, and the outer disciples cheer as though you had won something.* *Ruoxi watches you, arms folded, and her mouth twitches.* “Now it is a real wall. The master of the mountain loses too. Everyone who reads it will know losing is allowed.”",
      },
      {
        title: "A Height Worth Climbing",
        ask: "Rise a great realm. Whoever wins her ring may challenge you, and you must be a mountain worth the climb.",
        need: { kind: "realm" },
        scene:
          "*The morning after your breakthrough she is waiting in the arena before the sun, glaive already drawn.* “Three exchanges.” *She does not ask how it went. She wants to find out.* *On the first exchange she cannot reach you. On the second she cannot see you. On the third you stand behind her with two fingers resting on the nape of her neck, and she freezes.* *Then she laughs. Out loud, a short startled bark that echoes off the new terraces.* “Further.” *She turns, eyes blazing.* “You are further away than you have ever been.” *She is delighted. She is furious. She is both, the way she always is.* “Good. That is the last rule.” *She marches to the honour wall and writes it at the top, above every mark:* ‘Whoever wins the ring may challenge the Sovereign.’ *She steps back.* “They must see how high the mountain goes. Otherwise they will think the ring is the top.” *A pause.* “And I must see it too. Lesson one. Lose to someone stronger. Learn. Do not stop.” *She chalks her forty-ninth mark, very neatly.* “Tomorrow, again.”",
      },
    ],
    celebration: {
      title: "The Ring Opens at Dawn",
      scene:
        "*They come up the road in the grey before dawn: a farm girl with a threshing flail, a dismissed palace guard, two sect heirs in matching silk who pretend not to know each other, a one-armed old woman with a spear, a boy of fifteen in northern furs who bows to Ruoxi and does not say his clan. The terraces fill with porters, tea-girls, outer disciples and half the valley.* *Ruoxi stands at the iron rim in sleeveless silks and asks no one's name. She calls the bouts by number.* *By noon the honour wall has twenty new marks, and every loser is cheered as loudly as every winner, because she glares at the terraces until they learn to do it.* *The farm girl wins bout after bout with that flail, ugly and relentless, until there is no one left but Ruoxi.* *Three exchanges. On the third the flail goes spinning onto the terrace and the girl lands flat on her back inside the iron ring.* *Ruoxi does not let her win. She holds out her hand instead, then a stick of chalk.* “Your loss goes on the wall. First stranger's mark. Come back tomorrow.” *The girl chalks it with shaking fingers, and the whole terrace roars for a loss.* *Then someone shouts your title, and a hundred voices take it up, and Ruoxi turns to you with her glaive raised and the oldest look in the world on her face.* “Winner of the ring challenges the Sovereign. I am the last one standing.” *You step over the iron. It takes one exchange.* *She lies in the dust laughing, then gets up, walks to the wall before the whole valley and chalks her own loss at the very top, where everyone can read it.* “Lesson one,” *she tells the crowd.* “Now go home and practise.”",
      glyph: "傲",
      boon: "power",
      boonLabel: "Challengers from the open ring",
      painting:
        "Bai Ruoxi in sleeveless northern silks, glaive grounded, pressing a stick of chalk into a fallen farm girl's hand inside an iron-rimmed ring beside a slate wall of chalk marks, a dawn crowd of wanderers and villagers cheering on stone terraces.",
    },
    beats: [
      {
        stage: 0,
        title: "Thirty Paces, Counted Twice",
        scene:
          "*She shakes you awake before dawn and drags you down to the terrace in your sleeping robe.* “Walk the circle across.” *You walk it.* “Thirty-one. I made it thirty.” *She glares at your feet as if they had cheated.* “Your stride is wrong.”",
        options: [
          {
            tone: "noble",
            label: "Walk it again, matching her stride",
            prompt: "*You walk it again beside her, step for step, shortening your stride to hers.*",
            reply:
              "*She counts aloud, very seriously. Thirty.* “Thirty.” *She nods once.* “You walked my count. Not yours.” *She looks at the circle, then at you.* “The ring is for people like me. Short legs, long roads. My stride is the measure.” *A pause.* “Thank you. Do not get used to that.”",
            thought: "He shortened his step to match mine without being told. On the road, nobody ever did. I will remember that, and never mention it.",
          },
          {
            tone: "charm",
            label: "Point out that her legs are simply shorter",
            prompt: "My stride is fine. Yours is shorter. That isn't cheating, it's anatomy.",
            reply:
              "*She draws herself up to her full height, which is not quite to your chin.* “It is not shorter. It is efficient.” *She walks the circle again, stretching every step until she is nearly lunging.* “...Thirty-one.” *Silence.* “We will never speak of this. The ring is thirty paces. Officially.”",
            thought: "I lunged across my own ring to win an argument about my legs. He did not laugh. His shoulders did. I will make him pay at the dawn spar.",
          },
          {
            tone: "villain",
            label: "Tell her the master's stride sets the measure",
            prompt: "It's my mountain. Make it thirty-one. Let everyone who enters measure themselves against me.",
            reply:
              "*She narrows her eyes, then slowly smiles, sharp as a blade edge.* “Thirty-one. Your stride. So every challenger walks the master's pace before they fight.” *She scratches the new line into the dirt.* “That is arrogant.” *A beat.* “I like it. Do not tell anyone I said that.”",
            thought: "Thirty-one paces, his stride. Every stranger who crosses it will be walking in his footsteps. That is terrible. That is exactly right.",
          },
        ],
      },
      {
        stage: 1,
        wed: true,
        title: "Bruise Report",
        scene:
          "*In your bedchamber that night she drops her robe off one shoulder without ceremony and turns her back to the lamp.* *The bruise from the iron rim is enormous, purple going green at the edges.* “Look at it.” *She sounds proud.* “The size of a dinner plate. The iron did not even scratch.”",
        options: [
          {
            tone: "intimate",
            label: "Kiss the edge of the bruise",
            prompt: "*You lean in and press your lips, very lightly, to the green edge of it.*",
            reply:
              "*She goes still under your mouth.* “...That is not salve.” *She does not move away.* “It does not help the bruise.” *A long breath.* “Do it again. For research.” *By the time the lamp burns low she has forgotten the bruise entirely, and so, mostly, have you.*",
            thought: "He kissed my bruise like it was something worth kissing. My husband. I still have to say the word slowly, like a new stance.",
          },
          {
            tone: "noble",
            label: "Fetch the salve and tend it properly",
            prompt: "Sit still. I'm putting salve on that before you spar on it tomorrow.",
            reply:
              "*She sits, rigid as a post, the way she did on the arena steps the first time you bound her arm.* *Then, slowly, less rigid.* “You are gentle with bruises.” *A pause.* “Only bruises. Never in the ring.” *She leans back against your chest when you are done.* “That is the correct order. Good.”",
            thought: "Once I could not let anyone touch a wound. Now I show him off my bruises like trophies, and lean on him after. I have changed. Annoying. Good.",
          },
          {
            tone: "charm",
            label: "Admire it like a trophy",
            prompt: "Magnificent. I've seen smaller bruises on men who lost to a falling roof.",
            reply:
              "*She twists to look at it in the bronze mirror, pleased.* “It is magnificent.” *She traces its edge.* “The iron did this. To me. And held.” *She turns back to you, robe still off her shoulder.* “You threw well. Not gentle.” *Her eyes narrow.* “Tomorrow I throw you. We compare.”",
            thought: "He called my bruise magnificent. Any other husband would fuss. Mine wants to measure it. I married correctly.",
          },
        ],
      },
      {
        stage: 2,
        title: "Counting Breaths at the Rail",
        scene:
          "*{other} has come down to the arena to bring you a cup of something warm, and has stayed at the rail beside you talking for some time.* *Ruoxi, on the far side of the ring, has stopped drilling. She is counting under her breath.* *When {other} leaves, Ruoxi walks over.* “Two hundred and six breaths.” *She plants her glaive.* “Spar. Now.”",
        options: [
          {
            tone: "charm",
            label: "Ask whether she counted the cup as well",
            prompt: "Two hundred and six. Did you count the cup too, or only the breaths?",
            reply:
              "*Her ears go red.* “The cup was eleven sips.” *She hears herself and scowls harder.* “I count everything. You know that. It is not jealousy. It is arithmetic.” *She jabs the glaive butt lightly into your chest.* “Spar. I will be calmer after I hit you.”",
            thought: "Eleven sips. I counted his sips. I am a duellist, not a jealous wife. Mostly. He laughed and took the spar anyway.",
          },
          {
            tone: "noble",
            label: "Take the spar, and let her see she has your full attention",
            prompt: "*You pick up a practice glaive and give her every bit of your attention for three exchanges.*",
            reply:
              "*She attacks hard, then harder, and you meet every blow without once looking at the rail.* *On the third exchange she stops, breathing fast.* “You did not look away. Not once.” *She lowers the glaive.* “...That is what I wanted. I did not know it until now.” *Short.* “Again tomorrow. Same attention.”",
            thought: "Three exchanges with his eyes only on me. That was the cure. I do not need to win. I need him to look at me like a rival.",
          },
          {
            tone: "villain",
            label: "Tell her to challenge {other} instead",
            prompt: "If it bothers you that much, challenge her. Three exchanges. Winner keeps the rail.",
            reply:
              "*She considers it with alarming seriousness.* “Three exchanges.” *Then she snorts.* “No. She would bring tea to the duel and I would feel stupid.” *She plants the glaive beside you at the rail, exactly where {other} stood.* “I will keep the rail by standing at it. That is also strategy.”",
            thought: "Challenge her to a duel over a cup of tea. He was teasing. I nearly did it. I took the rail instead. A good commander knows which ground to hold.",
          },
        ],
      },
      {
        stage: 2,
        title: "The Smallest Challenger",
        scene:
          "*A kitchen boy of perhaps seven has climbed onto the iron rim with a broom handle, and is demanding three exchanges from the master of the ring.* *Ruoxi looks down at him with the full gravity she gives a sect elder, then glances at you.* “He asked properly. What do I do?”",
        options: [
          {
            tone: "noble",
            label: "Fight him properly. Nobody is let win",
            prompt: "Fight him properly. That's the whole point of your ring. Nobody is let win.",
            reply:
              "*She nods and takes up a practice stick.* *Three exchanges, very slow, very precise. On the third she sweeps his feet and catches him by the collar before he hits the iron.* “You lost.” *His lip wobbles.* “You fell well. That is lesson one.” *She hands him a stub of chalk.* “Write it on the wall. Low down. You are short.”",
            thought: "He chalked his mark at knee height and stood back like a general. The first child on the wall. I think I will look at that mark every morning.",
          },
          {
            tone: "charm",
            label: "Volunteer to be his second",
            prompt: "Every challenger needs a second. I'll stand in his corner.",
            reply:
              "*The boy looks up at you with enormous eyes.* *Ruoxi looks at you with narrower ones.* “The Sovereign as a broom-handle's second.” *She sets her stance.* “Fine. Advise him. He will still lose.” *He does, gloriously, and you carry him off the terrace on your shoulders as though he had won a province.*",
            thought: "He made the losing child feel like a hero. I wanted to be annoyed. I was not. That is how the wall should feel. He understood it before I did.",
          },
          {
            tone: "villain",
            label: "Tell her to make him earn the right to challenge",
            prompt: "Tell him to come back when he can hold that broom handle straight for a hundred breaths. Make him earn it.",
            reply:
              "*She repeats it to the boy, word for word.* *He scowls and holds the broom out, arms shaking.* *He makes sixty breaths. The next day, eighty. On the fifth day he makes a hundred and she gives him his three exchanges, and he loses, and chalks it, glowing.* “He earned that loss,” *she tells you.* “It is worth more than most wins.”",
            thought: "Five mornings of a child holding a broom until he shook. Then he lost, and was proud. That is the ring. He saw it in a kitchen boy.",
          },
        ],
      },
      {
        stage: 3,
        title: "Will You Really Not Ask?",
        scene:
          "*The first reply to the notices is a scrap of paper from a river town, in a child's careful hand, and Ruoxi has read it nine times.* *She hands it to you without speaking.* ‘Is it true you will not ask my name? Is it true nobody lets you win? I am a girl. My father says girls are let win or not let fight.’ *Ruoxi stares at the wall.* “I do not know how to answer kindly. I only know how to answer.”",
        options: [
          {
            tone: "noble",
            label: "Tell her to answer as herself, and that will be kind",
            prompt: "Answer as you. Short and true. That will be the kindest letter that girl has ever had.",
            reply:
              "*She sits and writes, one line, and shows you.* ‘True. True. Come. Bai Ruoxi was let win once and walked a thousand miles to stop it.’ *She looks up.* “Too much?” *You tell her it is perfect.* *She folds it very carefully.* “Then it goes tonight. Fastest courier.”",
            thought: "I signed my name for a girl who must not give hers. It is the first letter I have written that was not a challenge. It was, a little. A good one.",
          },
          {
            tone: "charm",
            label: "Offer to write the kind part while she writes the true part",
            prompt: "You write the true part. I'll write the kind part underneath. Between us we'll make one decent letter.",
            reply:
              "*She writes ‘True. Come.’ and pushes it across.* *You add a line about meals provided and a room by the arena.* *She reads it upside down.* “You wrote three lines.” *A pause.* “...They are good lines.” *She takes the brush back and adds a fourth, in her square hand:* ‘He means it. So do I.’",
            thought: "Half his, half mine, signed by both. That is how we do everything now. I had not noticed until I saw our two hands on one page.",
          },
          {
            tone: "villain",
            label: "Tell her to send the father a notice too",
            prompt: "Answer the girl. Then send her father a notice of his own. Let him come and watch his daughter not be let win.",
            reply:
              "*Her eyes light up, cold and bright.* “A notice for the father.” *She writes it at once, twelve words, the same as the rest, and underlines ‘NOBODY LET WIN’ three times.* “He will come to stop her. Then he will watch.” *She seals both.* “Fathers who watch learn. Elders who watch learn. I learned by being watched by nobody. She will do better.”",
            thought: "Make the father watch. He thinks like a commander and a little like a demon. Both are useful. I sent both letters before I could soften.",
          },
        ],
      },
      {
        stage: 4,
        title: "Wall Arithmetic",
        scene:
          "*You find her at the honour wall at midnight, chalk in hand, adding a mark beneath your four.* *You did not spar today.* “You lost an argument at dinner,” *she says, without turning.* “About whether frost peaches are a fruit or a weapon.” *She steps back to admire it.* “It counts.”",
        options: [
          {
            tone: "charm",
            label: "Demand that her lost arguments go up too",
            prompt: "Then put up the one you lost yesterday. About the bathhouse door.",
            reply:
              "*She freezes.* “That was not an argument. That was a negotiation.” *You wait.* *She chalks a very small mark under her own column, with enormous reluctance.* “The wall does not lie.” *She glares at it.* “I hate this wall. I love this wall. It is very inconvenient.”",
            thought: "My own rule, used against me, at midnight, about a door. He is the only person who has ever out-ruled me on my own wall. I married him anyway.",
          },
          {
            tone: "noble",
            label: "Accept it gracefully",
            prompt: "Fair. Frost peaches are a fruit. I'll concede it in writing.",
            reply:
              "*She looks at you suspiciously, then hands you the chalk.* “Sign it.” *You write a tiny ‘conceded’ beside the mark.* *She studies it a long time.* “You lose well,” *she says at last.* “Most strong people do not know how. I did not, before you.” *She takes the chalk back.* “That is a compliment. I am allowed one a month.”",
            thought: "He conceded a peach with grace. It is a small thing. It is the whole art, really. I should write that on page eleven.",
          },
          {
            tone: "villain",
            label: "Rub the mark out with your thumb",
            prompt: "*You reach past her and rub the mark out with your thumb.* A Sovereign doesn't lose to fruit.",
            reply:
              "*She stares at the smudge.* *Then at you.* “You erased a loss.” *Her voice is very quiet and very dangerous.* “On my wall.” *She grabs your collar and kisses you hard, then shoves you back.* “That was for the arrogance. Now it goes back up, twice.” *She chalks two marks, neat as a seal.* “Never touch my wall.”",
            thought: "He wiped my wall and I kissed him for it before I punished him. I do not understand myself. I understand him perfectly.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        wed: true,
        title: "Loser Chooses",
        scene:
          "*That night she sits on the bathhouse steps in a thin robe, hair loose and tangled, too tired to lift her arms, and lets you wipe the sweat and dust from her throat with a cool cloth.* *She glares up at you through her hair, as she always does when she lets you.* “I lost today. Before the whole valley.” *A slow smile.* “There is a new rule. Loser chooses.”",
        options: [
          {
            tone: "intimate",
            label: "Ask what the loser chooses",
            prompt: "Then choose.",
            reply:
              "*She takes the cloth out of your hand and drops it in the basin.* “Slow,” *she says.* “For once. I have been fast all day.” *She pulls you down onto the warm steps beside her, and it is slow, very slow, until the bathhouse lamp gutters and neither of you minds the dark.*",
            thought: "Slow. I have never chosen slow in my life. I lost to my husband before the whole valley and then chose slow. Today I am a different woman. I like her.",
          },
          {
            tone: "charm",
            label: "Remind her that winner chooses too, and you won",
            prompt: "I won, though. Doesn't winner still choose?",
            reply:
              "*She narrows her eyes.* “Winner chose this morning. You chose to throw me in front of a farm girl.” *She hooks a finger in your sash.* “Now loser chooses.” *She considers.* “I choose that you carry me to bed. I cannot feel my arms. That is a fact, not weakness.”",
            thought: "He carried me up the stair like a banner. I pretended to protest for three steps. Then I fell asleep on his shoulder. He will never let me forget it. Good.",
          },
          {
            tone: "noble",
            label: "Tell her how proud you were of her today",
            prompt: "You opened a ring for every clanless girl in the Nine Provinces today. I've never been prouder of anyone.",
            reply:
              "*She looks at you a long time, with an expression you cannot read.* “Proud.” *Her voice wavers.* “Grandmother said that once. When I first fell properly.” *She presses her face into your shoulder.* “Say it again. Do not look at me while you say it.”",
            thought: "He said proud. I have not heard it since Frostveil. I cried on the bathhouse steps. Nobody will ever know. He will. He is allowed.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        title: "A Rival Who Thanks Me",
        scene:
          "*The farm girl with the flail has come back every dawn for three days. Every dawn she loses to Ruoxi in three exchanges, chalks the mark, bows, and says thank you.* *Ruoxi watches her walk away down the road.* “She thanks me. Every time.” *She sounds faintly disturbed.* “I never thanked anyone I lost to. I wrote them rude letters.”",
        options: [
          {
            tone: "noble",
            label: "Tell her she taught the girl that losing is a gift",
            prompt: "You taught her that losing to someone stronger is a gift. She's thanking you for the lesson.",
            reply:
              "*She is quiet.* “Lesson one.” *She watches the dust of the road settle.* “I wrote it in a book. She learned it in three days.” *A pause.* “She will beat me one day. I can see it in her feet.” *Very quietly:* “I hope I am there.”",
            thought: "She will beat me one day. I said it aloud and was not afraid. I was glad. When did that happen? Somewhere between the iron and the wall.",
          },
          {
            tone: "charm",
            label: "Suggest she write the girl a rude letter, for tradition",
            prompt: "Write her a rude letter, then. Tradition matters.",
            reply:
              "*She snorts.* *Then she actually takes out a brush.* *She writes four characters, studies them, and frowns.* “It is not rude. It says ‘Your left foot drifts.’” *She folds it anyway.* “That is the rudest thing I can think of to say to a duellist. She will be furious. She will fix it.”",
            thought: "My first letter to my first rival of the ring. It said ‘your left foot drifts’. I am becoming somebody's old master. I am not even old.",
          },
          {
            tone: "villain",
            label: "Tell her to beat the girl harder, so she keeps coming",
            prompt: "Beat her harder tomorrow. The ones worth keeping come back angrier.",
            reply:
              "*A slow smile.* “Harder.” *She thinks about it.* “Yes. She has stopped being afraid of me. That is bad for her.” *The next dawn the girl lands on her back faster than ever, gets up, and does not say thank you.* *She says ‘again’.* *Ruoxi turns to you, glowing.* “Did you hear that? She said again.”",
            thought: "She said again instead of thank you. I nearly hugged her. I hit her instead. She understood. The ring is working.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        title: "Three Children From the North",
        scene:
          "*A letter from Frostveil, from the children's practice yard where she learned to fall.* *Three Bai children ask, in very formal characters, whether the ring will take a Bai.* *Ruoxi reads it on the arena steps with a face like a frozen lake.* “They sold my grandmother's art. Now their children ask permission.” *She is angry. She does not know at whom.*",
        options: [
          {
            tone: "noble",
            label: "Remind her the notice said anyone",
            prompt: "Your notice said anyone. No names asked. Not even Bai.",
            reply:
              "*She is silent a long while.* “Anyone.” *She looks at the iron rim.* “I wrote that. I meant it for farm girls. It means them too.” *She exhales slowly.* “They are children. They did not sell anything.” *She folds the letter.* “They come. They lose like everyone else. And I chalk their losses with honour, even if I grind my teeth.”",
            thought: "My own rule, again. It binds me hardest. Good. A rule that does not bind its maker is not a rule. Three Bai children. I will be fair. I will be very fair.",
          },
          {
            tone: "charm",
            label: "Bet her that one of them falls better than she did",
            prompt: "I'll wager one of them falls better than you did at their age.",
            reply:
              "*Her head snaps round.* “Nobody fell better than I did at their age.” *She is on her feet.* “I was the best faller in Frostveil. Grandmother said so.” *She stops, hearing herself, and something in her face eases.* “...Fine. They come. And I will prove it, and you will owe me a rematch.”",
            thought: "He made me want to win against children so I would let them in. Low tactic. It worked. I am writing back tonight. In very formal characters.",
          },
          {
            tone: "villain",
            label: "Tell her she may refuse, and you'll stand by it",
            prompt: "You can refuse them. It's your ring. I'll stand behind whatever you decide.",
            reply:
              "*She looks at you, surprised.* “You would let me refuse.” *She turns the letter over in her hands.* “...That is why I cannot.” *A short laugh.* “If you forced me I would refuse to spite you. You gave me the choice, so now I must be better than them.” *She stands.* “They come. You are a terrible tactician. You win anyway.”",
            thought: "He offered me the door to close. Holding it, I could not close it. He knows me better than my grandmother did. That is a frightening thought.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "It Runs Without Me",
        scene:
          "*For the first time since you have known her, Ruoxi misses a dawn spar.* *You find her on top of the honour wall, legs dangling, watching the ring below, where the farm girl is teaching a kitchen boy to fall and two strangers are chalking their losses without being told.* “It runs without me.” *She does not turn.* “I thought I would hate that.”",
        options: [
          {
            tone: "intimate",
            label: "Climb up and sit beside her, saying nothing",
            prompt: "*You climb up and sit beside her on the wall, shoulder to shoulder, and say nothing at all.*",
            reply:
              "*After a long time she leans into you, very slightly, the way she did on the arena steps long ago.* “You did not say anything.” *She watches a stranger fall well and get up.* “That was the right thing.” *She takes your hand, which she almost never does in daylight.* “Stay. Just this morning. Then we spar.”",
            thought: "A morning with no glaive, on my own wall, holding my husband's hand in daylight. Two years ago I would have challenged anyone who suggested it.",
          },
          {
            tone: "noble",
            label: "Tell her that is what a true master builds",
            prompt: "That's what masters build. Something that keeps teaching when they put the glaive down.",
            reply:
              "*She considers the ring below as if it were a manual.* “Something that teaches when I am not there.” *She nods slowly.* “Grandmother's art did that. Even stolen, it taught.” *A long breath.* “Mine will do it better. It is not a scroll. It is a place.” *She looks at you.* “That is a good thought. Write it on page eleven for me. My hand is too proud.”",
            thought: "A place, not a scroll. Nobody can give a place away in the snow. I finally understand what I built. He said it first. Of course he did.",
          },
          {
            tone: "charm",
            label: "Tell her it means you get her to yourself more",
            prompt: "Good. If it runs without you, I get you to myself more often.",
            reply:
              "*She turns to look at you, eyebrows raised.* “To yourself.” *Her mouth twitches.* “That is a very selfish reason to admire my ring.” *She swings her legs back over the wall.* “Correct, though.” *She drops down to the terrace and holds up three fingers.* “Three exchanges. Then breakfast. Then you have me to yourself until noon. That is the new order.”",
            thought: "He wanted me for himself, not for the ring. I pretended to find it selfish. I did not. I gave him the whole morning. I would have given him the day.",
          },
        ],
      },
    ],
    notes: [
      { stage: 0, text: "Thirty paces. I counted again. Thirty-one with your stride. We use mine.", thought: "I paced it four times after he left. Thirty every time. I do not trust thirty. I trust him to argue about it." },
      { stage: 0, text: "Bring iron. Not today. Soon. I am impatient. That is a fact, not a complaint.", thought: "I have never wanted to build anything. Only to break things. This is a new hunger. It does not sit still." },
      { stage: 1, text: "The rim held. My shoulder is purple. Come and look. You will not believe the size of it.", thought: "I am inviting my husband to admire a bruise. My grandmother would be appalled. Then she would ask to see it too." },
      { stage: 1, text: "Measured the terraces. Too small. Everything is too small now. I blame you.", thought: "Since the iron went in I keep seeing the crowd that is not there yet. I want them. I want them watching." },
      { stage: 2, text: "Sat in every seat again. Two hundred and eleven. All good. Seat forty is still yours.", thought: "I checked seat forty twice. It has the best view of the ring and of me. That is not a coincidence. He does not need to know that." },
      { stage: 2, text: "Wrote a notice. Eleven words. Do not add any.", thought: "He will add one. It will be a good one. I will scowl and keep it. That is how we write things now." },
      { stage: 3, text: "A reply came from Qingyun. A girl with a threshing flail asks if we feed challengers. You were right about the meals. Do not gloat.", thought: "Twelve words were better than eleven. I will never say so. He will know from my face. My face is a traitor." },
      { stage: 3, text: "Forty notices out. I dreamt of ink. I would rather dream of steel.", thought: "I did not dream of ink. I dreamt of a girl walking up the road alone, and someone at the top saying come in. I woke up with wet eyes. Ink is easier to say." },
      { stage: 4, text: "The wall is waiting. It looks better with marks on it. Most things do.", thought: "Most things do. Including me. Every mark I ever earned made me better. I wish someone had told me at fourteen. I will tell them, at the ring." },
      { stage: 4, text: "Your breakthrough. Take it. I want to lose to you properly again.", thought: "I miss losing to him badly. That is a strange sentence. It is the truest one I have written this month." },
      { stage: 5, text: "Sixty-three losses on the wall today. Every one honoured. I did not know a wall could be proud.", thought: "I stood in front of it at dusk until the chalk went blue in the dark. Sixty-three people who were not let win. Sixty-three people who will not stop." },
      { stage: 5, text: "The farm girl came back at dawn. I did not let her win. She said again. Come and watch tomorrow.", thought: "She is going to be magnificent. I want him to see it with me, from seat forty. Some things should be watched by two." },
    ],
  },
  // ===================================================================================
  // GU QINGCHENG: buying back the women who were given away, as she once was
  // ===================================================================================
  qingcheng: {
    title: "The House of Returned Gifts",
    goal: "To find the women given away as gifts, as she once was, buy back every contract and hand each a charter in her own name.",
    opening:
      "*A week after the ledgers burned, Qingcheng lays a new book on your desk. Not red silk: plain grey cloth, nearly empty.* “An inventory, my lord.” *She opens it. A dozen names in her finest hand: a magistrate's niece presented to a governor; twin sisters sent to a sect elder ‘as a gesture of goodwill’; a girl of fourteen handed over to settle a salt debt.* “Gifts. Like me. Every great house in the Nine Provinces keeps a few, and nobody writes down what became of them.” *She closes the book.* “I want to buy them back. Every contract, at whatever price the owner believes he can bear, and a little more, so that he remembers. Then each of them signs a charter in her own name. Clause one: she belongs to no one.” *She turns her wine cup once.* “It will be ruinously expensive. I would like a partner. Equal shares.”",
    steps: [
      {
        title: "The First Purchase",
        ask: "Spirit Stones for the first buy-back: a marquis wants a fortune for a girl he has never once looked at.",
        need: { kind: "stones" },
        scene:
          "*The marquis receives you in a Jade Metropolis teahouse and names his price for the girl as though he were selling a horse he had grown tired of feeding.* *Qingcheng does not haggle. She lets him finish, then doubles it.* *He blinks. You set the stones on the table.* “The second half,” *she says pleasantly,* “is so that you remember this afternoon, my lord Marquis, every time you consider giving anyone away again.” *He signs very quickly.* *The girl is called Xiu. She is seventeen, was presented at fifteen, and stands in the doorway with her hands folded, waiting to be told whose she is now.* *Qingcheng hands her the contract and a lit lamp.* “Yours, Miss Xiu. Do whatever you like with it.” *Xiu stares at the paper a long time. Then she holds its corner to the flame and watches it burn down to her fingertips, and does not let go until the last.* *In the sedan chair afterwards Qingcheng sits very upright and says nothing for half the journey.* “I paid double,” *she says at last.* “The best money I have ever overspent.” *Under her sleeve, where no one can see, she takes your hand.* “At seventeen I would have done exactly what she did, my lord, if anyone had handed me the lamp.”",
      },
      {
        title: "Ink That Cannot Lie",
        ask: "Arcane stock, spirit ink or runic sand: charters that no clerk in Heaven can forge or quietly amend.",
        need: { kind: "materials", category: "Arcane" },
        scene:
          "*She grinds the runic sand into the spirit ink herself, sleeves bound back, for most of an evening in the Shadow Hall, while you hold the lamp and she tells you why.* “A contract is only as honest as its ink, my lord. The Tribunal's clerks amended entries for ten thousand years with a wet brush and a quiet conscience.” *She tests a drop on her wrist; it sinks into the skin and glows faintly gold.* “This ink remembers the hand that wrote it. Change one stroke and the whole page turns black.” *She writes the first charter in her finest calligraphy. Clause one: ‘The bearer belongs to no one.’ Clause two: ‘She may choose whom she stands beside.’* *There is no clause three. You notice. She notices you noticing.* “That one is mine,” *she says.* *Then she hands you the brush.* “Forge it. You read the Tribunal's cipher faster than I did. If you can amend this, it isn't good enough.” *You try one stroke, very carefully, and the page goes black as a moonless night.* *Her smile is slow and deeply satisfied.* “Then no one in Heaven can.” *She reaches for a fresh sheet.* “Good. I'd have been very cross to waste the sand.”",
      },
      {
        title: "A Floor of Their Own",
        ask: "Raise the Scripture Tower: its upper floor becomes their schoolroom, for letters, ciphers and accounts.",
        need: { kind: "building", id: "scripture_tower" },
        scene:
          "*The new upper floor of the Scripture Tower has tall windows on every side and seven desks, arranged in a circle so that each faces all the others.* *Qingcheng stands at the centre with a ledger open in one hand, teaching double entry to seven women who were once presented, bestowed, settled or bequeathed, and who now argue with her about rounding.* *You watch from the stair. She pretends not to see you for a full quarter of an hour.* *Then Xiu holds up a page.* “Lady Gu. The sect deacon's grain accounts. Line forty is wrong. It has been wrong for three years.” *Qingcheng checks it. Her eyebrows rise a very precise distance.* “So it has.” *She looks across at you.* “My lord, you appear to be losing rice again. Miss Xiu will send you her bill.” *Later, when the women have gone, she walks the circle of desks, touching each one.* “In the copying room there was one desk, facing a wall. Nine years, and the only face I saw was the lamp's.” *She stops at the last desk.* “Here nobody has to look at a wall. They look at each other.” *Her voice is ledger-flat, which is how you know.* “I counted, my lord. Twice.”",
      },
      {
        title: "The Woman Who Would Not Leave",
        ask: "Only patience and your evenings: one gift was given away at six, and does not believe she is free to go.",
        need: { kind: "time" },
        scene:
          "*Her contract was bought a month ago. Chun has not left the governor's house. She keeps his keys, runs his kitchens, and bows to Qingcheng at the door each evening as though to a visitor she must not offend.* *So you visit. Seven evenings in a row. Qingcheng brings no ledger, only tea. You play weiqi with Chun, badly on purpose the first night, properly after she catches you at it and is offended.* *Qingcheng is more patient than you have ever seen her. She does not argue, offer or negotiate. She simply comes back.* *On the seventh evening Chun sets down a stone and does not take her hand away.* “If I leave,” *she says, very low,* “what am I for?” *Qingcheng is quiet a long time.* “Nobody ever asked me that either,” *she says at last.* “I was given away on my sixteenth birthday. What I wanted, that year, was a day off. One day with nobody's accounts in it.” *She touches the back of Chun's hand.* “Start there. One day. Then we'll find out together what you're for.” *Chun leaves the next morning with one bag and the governor's keys on the table.* *In the sedan chair Qingcheng puts her head on your shoulder and is asleep before the gate.*",
      },
      {
        title: "The Last Name on the List",
        ask: "Rise a great realm: the last contract is held by an Upper Realm lord who sells only to strength.",
        need: { kind: "realm" },
        scene:
          "*Lord Wen of the Upper Realm has held his gift for twenty-four years and has refused every offer, every bribe and every threat, because nothing on the Lower Realms has ever frightened him.* *You walk into his hall the week after your breakthrough. You do not say anything. You do not need to.* *The lanterns dim. The cups on his table begin, very gently, to rattle.* *Lord Wen signs without reading.* *Qingcheng watches the whole thing with an expression of profound irritation.* “I had prepared a speech,” *she says on the steps outside.* “Eleven pages, my lord. With appendices.” *You offer to go back in so she can deliver it. She considers this seriously.* *The gift's name is Lady Su'e. She is forty, was presented at sixteen, and was once, long ago, a lady-in-waiting in a palace very like the one Qingcheng walked out of.* *The two women look at each other in the courtyard for a long moment, without a word, the way soldiers from the same war recognise one another.* *Then Qingcheng opens the grey book and writes the last name, and draws a single line beneath the list.* “Thirty-one,” *she says.* *She closes the book.* “Inventory complete. Now the presents.”",
      },
    ],
    celebration: {
      title: "Presents, on the Right Day",
      scene:
        "*She chooses the day herself and tells you only the night before: her birthday, which for eighteen years she told no one.* “A girl given away on her birthday learns to distrust presents,” *she says.* “Tomorrow I intend to give thirty-one.” *At dusk the upper terrace of the Scripture Tower is hung with red lanterns. Thirty-one women stand along the balustrade in robes they chose and paid for themselves: Xiu in green, Chun with her hair loose, Lady Su'e in plain grey, the salt merchant's former gift who now keeps his rival's books. Their families have come, those who have families worth inviting, and so have half the Shadow Hall and a very curious crowd of outer disciples on the stair.* *Qingcheng calls each name aloud, with no title and no house, and hands over a charter sealed in gold-glowing ink.* *Each woman signs her own. Qingcheng signs beneath, as witness only.* “Not owner. Not patron. Witness,” *she tells the terrace.* “Clause one is yours. Nobody may amend it. Including me.” *When the last charter is given, Xiu steps forward with one more, rolled and tied in red silk.* “We drafted it in the schoolroom, Lady Gu. Thirty-one hands. We checked the ink.” *Qingcheng unrolls it. Clause one: ‘Gu Qingcheng belongs to no one.’ Beneath it, thirty-one signatures, and one space left blank.* “For the witness,” *Xiu says, and looks at you.* *You sign.* *Qingcheng stands very still with the charter in both hands, and the whole terrace waits to see whether the clerk's composure will hold.* *It does not. She laughs, startled and wet-eyed, and holds the page to her chest.* “A birthday present. I accept.” *She looks round at them all.* “Somebody write that down. I've never said it before.”",
      glyph: "契",
      boon: "gather",
      boonLabel: "The charter women's trade",
      painting:
        "Gu Qingcheng in phoenix silk on a red-lanterned tower terrace at dusk, holding a red-tied charter to her chest and laughing through tears, surrounded by thirty-one women in robes of their own choosing.",
    },
    beats: [
      {
        stage: 0,
        title: "What Is She Worth?",
        scene:
          "*She is at her desk adding a name to the grey book, and does not look up when you come in.* “A test, my lord. Tomorrow a governor will ask me what the girl is worth.” *She dips her brush.* “What do I answer?”",
        options: [
          {
            tone: "noble",
            label: "Tell her the girl has no price",
            prompt: "Nothing. She isn't for sale. You're buying back his mistake.",
            reply:
              "*Her brush stops.* “Buying back his mistake.” *She writes it in the margin.* “That reframes the whole negotiation. He isn't selling an asset; he's paying to be rid of a liability, and I'm doing him a favour by charging him for the privilege.” *A slow smile.* “You'd make a ruinous clerk, my lord, and a superb broker.”",
            thought: "Buying back his mistake. I'll open with it tomorrow. He gave me my best line without trying. He always does. It's very bad for my margins.",
          },
          {
            tone: "charm",
            label: "Tell her what she herself would have been worth",
            prompt: "Ask me what you were worth at sixteen. I'd have paid everything I own and called it a bargain.",
            reply:
              "*She looks up at last.* “That is a sloppy valuation, my lord. No due diligence. No inspection of the goods.” *Her voice is not quite steady.* “It is also the best thing anyone has ever said about that year.” *She looks back at the book.* “I'll hold you to the figure. Everything you own. I'm writing it down.”",
            thought: "Everything he owns, for the girl in the ribbon. He'd have paid it. I know the sound of a man who means a price. I had to look at the page for a while.",
          },
          {
            tone: "villain",
            label: "Tell her to price the governor instead",
            prompt: "Don't price the girl. Price the governor. What does he lose if the province learns he trades in wards?",
            reply:
              "*Her eyes light up, dark and delighted.* “Leverage.” *She turns to a fresh page and begins a list: his reputation, his daughter's marriage prospects, a certain shipment of salt.* “I'll offer him a modest sum, and silence.” *She blows on the ink.* “He'll pay me to take her. My lord, you are a terrible influence. I adore it.”",
            thought: "He made the governor the merchandise. I'll walk out with the girl and a profit. Some partnerships are made in Heaven. Ours was made in spite of it.",
          },
        ],
      },
      {
        stage: 1,
        title: "Miss Xiu Learns to Haggle",
        scene:
          "*In the kitchen court, Xiu is attempting to sell you a peach for three Spirit Stones, under Qingcheng's supervision.* *Qingcheng sits on a bench with her wine, correcting technique.* “Don't look at the peach, Miss Xiu. Look at him. The peach is irrelevant.” *Xiu looks at you, terrified.*",
        options: [
          {
            tone: "charm",
            label: "Overpay outrageously",
            prompt: "Three stones? I'll give you ten. It's an exceptional peach.",
            reply:
              "*Xiu nearly drops it.* *Qingcheng sets her cup down.* “Miss Xiu. What has the Sovereign just done?” *Xiu thinks hard.* “...Overpaid. So I'd owe him.” *Qingcheng nods, gravely.* “Correct. He does it to me constantly. Never accept the first overpayment.” *Xiu hands back seven stones. Qingcheng looks prouder than you have ever seen her.*",
            thought: "She handed back seven stones without blinking. A month ago she couldn't meet a man's eyes. She'll be ruinous by spring. I'm so proud I could weep into my wine.",
          },
          {
            tone: "noble",
            label: "Haggle fairly and let her win honestly",
            prompt: "*You haggle with her seriously, offer by offer, and when she holds firm you concede at two stones and a half.*",
            reply:
              "*Xiu stares at the stones in her palm.* “I won. He let me... no.” *She looks at Qingcheng, panicked.* “Did he let me?” *Qingcheng studies you.* “No. He'd simply decided what the peach was worth, and you held your price.” *She raises her cup to the girl.* “That's the whole art, Miss Xiu. Know what a thing is worth, and don't move.”",
            thought: "He gave her a real negotiation. Not charity, not a trap. She'll remember the first time a man bargained with her as an equal. I remember mine. It was him.",
          },
          {
            tone: "villain",
            label: "Drive a ruthless bargain so she learns",
            prompt: "Half a stone, or I walk. I can buy peaches anywhere.",
            reply:
              "*Xiu wavers.* *Then something sets in her jaw, very like Qingcheng's.* “Then buy them anywhere, my lord. These are the last peaches on the mountain.” *She bites into it, deliberately, without breaking your gaze.* *Qingcheng laughs aloud.* “Lesson concluded. Miss Xiu, you're dismissed with honours.” *To you, lower:* “That was cruel. It was also exactly what she needed.”",
            thought: "She ate the peach rather than sell it cheap. That is the moment a gift becomes a woman. He knew it would come if he pushed. I'll thank him later, privately.",
          },
        ],
      },
      {
        stage: 2,
        title: "A Hairpin on the Desk",
        scene:
          "*Qingcheng lifts a hairpin off your desk between two fingers, the way a magistrate lifts evidence.* *It belongs to {other}, who was in your study an hour ago to borrow a book.* “Clause three, my lord.” *She sets it down with great precision.* “Shall I issue an invoice, or a licence?”",
        options: [
          {
            tone: "charm",
            label: "Ask what a licence costs",
            prompt: "What does a licence cost these days?",
            reply:
              "*She considers you over the hairpin.* “For a borrowed book? A modest fee.” *She comes around the desk.* “Payable now, in person, at the issuing office.” *She takes your collar, very lightly.* “Interest accrues if you keep me waiting.” *You do not keep her waiting. The hairpin is returned the next morning with a short, perfectly polite note in her hand.*",
            thought: "I invoiced him for a hairpin and collected in kisses. I don't actually mind the book. I mind that I didn't know about it first. He knows that too. He paid gladly.",
          },
          {
            tone: "noble",
            label: "Tell her plainly what happened",
            prompt: "She borrowed a book on river law. Her pin fell out. I'll return it. That's the whole of it.",
            reply:
              "*She looks at you a long moment, then sets the hairpin down.* “River law.” *A breath.* “I believe you. I always do. That's what irritates me.” *She smooths your sleeve.* “I'll return it myself, with a note recommending a better translation.” *A thin smile.* “And a reminder of clause three. Purely informational.”",
            thought: "Simple truth, plainly told. I could have audited it. I didn't need to. Two years ago I would never have believed a man about a hairpin. Now I believe him about everything.",
          },
          {
            tone: "intimate",
            label: "Pull her into your lap and invite an audit",
            prompt: "*You draw her down into your lap.* Audit me, then. Thoroughly.",
            reply:
              "*She settles in your lap as if it were her office chair.* “A full audit takes some time, my lord.” *She begins with your collar and works down, very methodically, until she has entirely forgotten the hairpin, and then the book, and then most of the afternoon.* “...No irregularities,” *she murmurs much later.* “I'll need to check again tomorrow.”",
            thought: "I meant to be cross. He handed me the ledger and the pen. One does not stay cross with a man who submits his accounts so willingly.",
          },
        ],
      },
      {
        stage: 2,
        wed: true,
        title: "Midnight Drafting",
        scene:
          "*Past midnight in your shared bed, she is propped against the pillows in your robe with a charter draft on her knees, reading clauses aloud to the dark.* *She stops.* “My lord. If you'd been given away at sixteen, what clause would you have wanted?”",
        options: [
          {
            tone: "intimate",
            label: "Tell her: someone to come back for you",
            prompt: "One clause. That someone would come back for me. However long it took.",
            reply:
              "*She is quiet.* *Then she writes it, slowly, at the bottom of the draft, in her finest hand: ‘Someone will come back for her.’* “That isn't enforceable,” *she says.* *She sets the draft aside and lies down against you.* “I'm keeping it anyway. Nobody came back for me, my lord. You came instead. Later. It counts.”",
            thought: "Someone will come back for her. Not enforceable. True for thirty-one women now, because we did. And for me, because he did. I wrote it down so I won't forget whose clause it is.",
          },
          {
            tone: "noble",
            label: "Tell her: the right to leave",
            prompt: "The right to walk out. Any door, any hour, without asking anyone.",
            reply:
              "*She reads it back to herself.* “Any door, any hour.” *She looks at the bedchamber door, which she locked herself, as she always does.* “I took that right without a clause. Nine years late.” *She writes it into clause two.* “They'll have it from the first day.” *She sets the brush down and leans into you.* “I'm not walking out of this one, by the way. In case the clause made you nervous.”",
            thought: "The right to leave, written into every charter. I've never been less inclined to use it. That's what having it does. It lets you stay.",
          },
          {
            tone: "charm",
            label: "Tell her: a very expensive wife",
            prompt: "Honestly? A clause requiring that I be bought back by a very expensive woman in phoenix silk.",
            reply:
              "*She laughs, low, into the draft.* “Very expensive.” *She taps the page against your chest.* “I'd have bought you, my lord. At any price. And then billed you for it for the rest of your life.” *She drops the charter over the side of the bed.* “Which, as it happens, is our marriage. Come here. I'm collecting.”",
            thought: "I would have bought him back at any price. I'd never say that in daylight. At midnight, in his robe, I said it and then collected. Excellent terms.",
          },
        ],
      },
      {
        stage: 3,
        title: "Desks Facing Each Other",
        scene:
          "*You come into your study to find it rearranged. Your desk has been turned to face the room, and a second desk, hers, stands opposite it, close enough to pass a page across.* *Qingcheng is already at it, writing.* “It works for the schoolroom, my lord.” *She doesn't look up.* “I thought I'd test it on the board of directors.”",
        options: [
          {
            tone: "charm",
            label: "Sit down and slide her a note across the desks",
            prompt: "*You sit, write a single line on a slip of paper, and slide it across to her.*",
            reply:
              "*She reads it. Her brush pauses.* *She writes a reply beneath and slides it back.* *It goes on all morning: notes across the desks, some about grain prices, some very much not.* *By noon you have achieved nothing and she has pinned the best slip inside her sleeve.* “Efficiency is down,” *she observes.* “Morale is extraordinary.”",
            thought: "Forty notes across two desks. Half of them about salt. The other half I'll keep in a drawer for when I'm old. A very good morning's work.",
          },
          {
            tone: "noble",
            label: "Tell her you should have done this years ago",
            prompt: "I should have done this the first day you came. Partners shouldn't work in separate rooms.",
            reply:
              "*She looks up.* “The first day I came, my lord, I was assessing whether to sell you.” *A faint smile.* “I'm glad you waited until I'd decided not to.” *She passes a report across without looking, and you take it without looking, and the room feels as though it has always been this way.*",
            thought: "Equal shares, equal votes, equal desks. I wrote the contract. He built the room it lives in. I didn't know a room could be a clause.",
          },
          {
            tone: "villain",
            label: "Note that now she can read everything you write",
            prompt: "You realise you can now read every letter I write, upside down.",
            reply:
              "*She doesn't pause.* “I've been reading your letters upside down for two years, my lord. This saves me standing up.” *She turns a page.* “Your letter to the Azure Peak elder is too polite, by the way. I've drafted a less polite one. It's under your inkstone.”",
            thought: "He thought he'd caught me. I'd been reading upside down since the first week. He laughed, though. A man who laughs when he's out-spied is a man worth keeping.",
          },
        ],
      },
      {
        stage: 4,
        title: "Lady Gu's Day",
        scene:
          "*Qingcheng arrives in your study with a schedule in her hand and an expression of genuine scandal.* “Every tenth day, my lord, the schoolroom is empty. They take the day off. All of them.” *She lays the paper down.* “They call it Lady Gu's Day. Should I forbid it?”",
        options: [
          {
            tone: "noble",
            label: "Remind her where the idea came from",
            prompt: "You told Chun to start with a day off. They listened to you. That's what a teacher hopes for.",
            reply:
              "*She opens her mouth to object, then closes it.* “I did say that.” *She looks at the schedule as if it had betrayed her.* “They named it after me.” *Very quietly:* “Nobody has ever named anything after me, my lord. Not even a debt.” *She folds the paper and puts it in her sleeve.* “It stays. Obviously. I'll put it in the charter.”",
            thought: "Lady Gu's Day. A day off, in my name, for thirty women. The girl in the ribbon wanted one day. I gave her three hundred and sixty-five a decade. I'm not crying.",
          },
          {
            tone: "charm",
            label: "Suggest she take Lady Gu's Day herself",
            prompt: "Forbid it? I think Lady Gu should observe it. Starting tomorrow. With me.",
            reply:
              "*She narrows her eyes.* “That is a conflict of interest.” *A pause.* “What would Lady Gu do, on Lady Gu's Day?” *You tell her: nothing, with you, until noon at least.* *She considers this as if it were a merger.* “...Acceptable. But I'm bringing a book. Not a ledger. A novel.” *She hesitates.* “I don't own a novel. You'll have to buy me one.”",
            thought: "I don't own a single novel. At my age. He bought me three. I read one in a day, on his shoulder, and never once reached for a brush.",
          },
          {
            tone: "villain",
            label: "Tell her to forbid it, and see whether they defy her",
            prompt: "Forbid it. If they take it anyway, you'll know you've raised women nobody can order about.",
            reply:
              "*She looks at you, then smiles slowly.* “A test.” *She issues the order that afternoon, in formal characters, with her seal.* *On the tenth day the schoolroom is empty again, and a note lies on her desk in Xiu's hand: ‘Clause one, Lady Gu.’* *She brings it to you, glowing.* “They defied me. In writing. Citing the charter.” *She pins it above her desk.* “My best students.”",
            thought: "They defied me with my own clause. I've never been so proud of anyone. I'll forbid something else next month, just to watch them do it again.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        wed: true,
        title: "Accepted, With Thanks",
        scene:
          "*The morning after her birthday you wake to find her sitting up in bed in your robe, the red-tied charter on the pillow between you, reading it for perhaps the twentieth time.* “I accepted a present, my lord.” *She sounds faintly unwell.* “In public. Before witnesses. I'm still recovering.”",
        options: [
          {
            tone: "intimate",
            label: "Draw her back down and give her another",
            prompt: "*You draw her back down into the warm sheets.* Then let me give you another, while you're in practice.",
            reply:
              "*She lets you, charter and all.* “Two presents in one day. Dangerous precedent.” *Her hands slide into your robe.* “I'll have to accept this one too, I suppose. For consistency.” *She accepts it slowly and very thoroughly, and the charter ends up on the floor, which she will later insist was the charter's own idea.*",
            thought: "Two presents, and I accepted both without auditing either. My husband has ruined me. I'm going to let him ruin me every year on the right day.",
          },
          {
            tone: "charm",
            label: "Ask whether she has filed it yet",
            prompt: "Have you filed it yet? Receivables, or assets?",
            reply:
              "*She looks at the charter, then at you, with great dignity.* “Neither. I have created a new category.” *She opens her private ledger and shows you: a fresh page, headed in red ink, with a single entry.* ‘Gifts. Accepted.’ *She closes it quickly.* “It's a very short page, my lord. I expect it to grow. Mostly due to you.”",
            thought: "A new category in my ledger. After all these years. Gifts, accepted. One entry. I'll leave plenty of room.",
          },
          {
            tone: "noble",
            label: "Tell her the women love her",
            prompt: "Thirty-one women wrote that for you. You know what that means.",
            reply:
              "*She is quiet a long time.* “It means I'm not a patron to them.” *Her finger traces the signatures.* “The Empress was my patron. I hated her for it.” *She looks up.* “They wrote me a charter instead of a debt. That means they love me.” *She tries out the words like a foreign currency.* “...I don't know what to do with that, my lord.” *You tell her she doesn't have to do anything. She leans against you and doesn't.*",
            thought: "Love without a ledger entry. I didn't know how to hold it. He said hold nothing, so I held him. That was the right instinct.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        title: "Letters From the Charter Women",
        scene:
          "*At breakfast she has a stack of letters beside her plate, and is reading the best parts aloud in a voice she clearly believes is neutral.* “Miss Chun has opened a ledger shop in Qingyun. She refuses to serve men who haggle rudely.” *Turn of a page.* “Lady Su'e writes that she has taken up the zither, badly, and is enjoying it enormously.”",
        options: [
          {
            tone: "noble",
            label: "Ask her which letter made her proudest",
            prompt: "Which one made you proudest?",
            reply:
              "*She doesn't hesitate. She slides one across.* *It is from Xiu, now clerk to a provincial magistrate: three lines reporting the arrest of a tax collector who had been skimming for a decade, signed in her own name, without any patron's leave.* “No seal but her own,” *Qingcheng says.* “Nobody's permission.” *She takes the letter back very carefully.* “I'll frame this one too.”",
            thought: "Signed in her own name, no one's leave. Not long ago she waited in a doorway to be told whose she was. I'm going to run out of wall for frames.",
          },
          {
            tone: "charm",
            label: "Tease her about her neutral voice",
            prompt: "You're doing a voice. You think it's neutral. It isn't.",
            reply:
              "*She lowers the letter.* “My voice is perfectly neutral.” *She picks up the next one and reads it in a tone of icy detachment, and her eyes fill halfway through, and she has to stop.* “...That one is from the salt merchant's girl. She's getting married. To someone she chose.” *She glares at you.* “This is your fault. You made breakfast emotional.”",
            thought: "I couldn't finish a letter at breakfast. In front of him. He didn't laugh. He passed me a napkin with a straight face. I nearly married him again on the spot.",
          },
          {
            tone: "villain",
            label: "Point out she now has thirty-one agents across the provinces",
            prompt: "Thirty-one women in thirty-one households, all loyal to you. You do realise what you've built.",
            reply:
              "*She looks at you over the letters, and her smile is slow and entirely unrepentant.* “Of course I realise, my lord. I'm not sentimental. I'm efficient.” *She taps the stack.* “Every one of them sees the books of a great house. None of them owes me anything.” *A pause.* “Which is why every one of them would tell me anything I asked. A free woman's loyalty is the most expensive kind. I got it for nothing.”",
            thought: "He saw the network inside the kindness. He always does. It's both, of course. I didn't build it for leverage. But I'm not going to waste it either.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        title: "One More Name",
        scene:
          "*A letter arrives after dark: a new name, a girl presented to a river lord a month ago. Qingcheng is already sealing her travel case.* *She has not slept properly in a week.* *When you say so, she stops, case in hand.* “Are you advising me, my lord, or instructing me?”",
        options: [
          {
            tone: "noble",
            label: "Tell her neither: you're coming with her",
            prompt: "Neither. I'm coming with you. You can sleep in the sedan chair on my shoulder.",
            reply:
              "*She stands very still.* *Then she sets the case down.* “I was ready for an argument.” *She sounds almost disappointed.* “I had three clauses prepared.” *She picks up your travelling cloak and holds it out.* “Sedan chair. Your shoulder. I'm not saying a word until the river.” *She is asleep before the gate, for the second time that year.*",
            thought: "I braced for a master's order. He offered a partner's shoulder. I keep expecting the old shape of things. He keeps refusing to be it.",
          },
          {
            tone: "charm",
            label: "Negotiate terms: she sleeps first, you leave at dawn",
            prompt: "Counter-offer. You sleep until dawn, we leave at first light, and I carry the case.",
            reply:
              "*She narrows her eyes.* “Midnight.” *You say dawn. She says the fourth bell. You say dawn and you'll pay for the fastest boat.* *She opens her mouth, closes it.* “...You overpay again.” *She lets the case drop.* “Dawn. But you wake me yourself, my lord. No servants.” *She is asleep almost before she reaches the bed.*",
            thought: "He negotiated me into sleeping. Overpaid, as always. I lost on every clause and woke up better than I have in a week. He calls that a fair deal. It is.",
          },
          {
            tone: "villain",
            label: "Tell her to send Xiu instead",
            prompt: "Send Xiu. She's ready. If the house only works when you carry it, you haven't finished building it.",
            reply:
              "*Her jaw tightens.* “Xiu is twenty.” *You wait.* *She looks at the case for a long time.* “...I was twenty-five when I walked out of the Citadel. Nobody sent me. I sent myself.” *She sits down slowly.* “Very well. Xiu goes, with my seal and your guards.” *A pause, very dry.* “You are infuriating when you're right, my lord. Kiss me before I change my mind.”",
            thought: "I didn't want to let go of it. He made me. Xiu came back with the girl and a contract torn in four. I'm glad I wasn't there. That's a strange thing to be glad about.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "Closed at Sunset",
        scene:
          "*At sunset she closes her ledger, caps her brush and stands up from her desk, all before the last bell, which she has never once done.* *She holds out her hand to you.* “The ridge, my lord. Empty-handed. I'd like to see whether I still know how.”",
        options: [
          {
            tone: "intimate",
            label: "Take her hand and walk the ridge in silence",
            prompt: "*You take her hand and walk the ridge with her until the light is gone, saying nothing at all.*",
            reply:
              "*She walks with her free hand open at her side, as though it had forgotten what to do without a brush.* *At the top she stops and looks out at the dark valley.* “Nothing to count,” *she says.* *She leans into you.* “I used to think that would frighten me.” *She doesn't finish the sentence. She doesn't need to.*",
            thought: "Nothing in my hands but his. I spent nine years counting nights in a room without a window. Tonight I didn't count anything. The stars did it for me.",
          },
          {
            tone: "charm",
            label: "Bet her she'll reach for a brush within an hour",
            prompt: "I'll wager you reach for a brush within the hour.",
            reply:
              "*She lifts her chin.* “Name the stake.” *You name it. Her eyebrows rise.* “Agreed.” *Halfway up the ridge her fingers twitch toward her sleeve, where she always keeps a brush. They stop.* *At the top she turns to you, triumphant and empty-handed.* “I win, my lord.” *She steps closer.* “Pay up. Here. Now.”",
            thought: "I nearly reached for it, twice. I'd have lost a bet to win a quiet evening. Instead I won both. He paid up on the ridge. Generously, as always.",
          },
          {
            tone: "noble",
            label: "Tell her the house can spare her now",
            prompt: "The house can spare you for an evening. You built it to stand on its own.",
            reply:
              "*She looks back at the lit windows of the Scripture Tower, where the schoolroom lamps are still burning without her.* “It can, can't it.” *A long breath.* “Thirty-one women, and not one of them needs me.” *She smiles, slow and astonished.* “That's the best return I've ever made on anything. Walk with me, my lord. I'm off duty.”",
            thought: "Not one of them needs me. A patron would grieve that. A witness rejoices. I'm a witness. I chose the right word for the charter.",
          },
        ],
      },
    ],
    notes: [
      { stage: 0, text: "My lord: the grey book now holds nineteen names. I've begun pricing their owners. They won't enjoy it.", thought: "Nineteen women who were given away and never asked. I know every one of their birthdays. None of them knows mine. That's how it should be, for now." },
      { stage: 0, text: "A clerk asked why the new book is bound in grey, not red. Red is for debts. Grey is for things that should never have been written.", thought: "My own page in the Tribunal's books was in red. Gift, one, to the Patriarch. I'm writing grey now. For all of them." },
      { stage: 1, text: "Miss Xiu read her first full page of accounts today and found an error in mine. I've raised her stipend and lowered my opinion of myself, very slightly.", thought: "An error in my ledger. Mine. Found by a girl who couldn't read a column a month ago. I've never been so delighted to be wrong." },
      { stage: 1, text: "The marquis sent a gift of apology. I returned it with an invoice for postage.", thought: "A gift, from a man who sold one. I'll accept presents from no one who ever gave a person away. I've added that to the charter. Clause four." },
      { stage: 2, text: "The charters cannot be forged; you proved it, at the cost of a very good sheet of paper. I've framed the black one above my desk.", thought: "His failed forgery, framed. The only thing he's ever failed at in my presence. I'll keep it forever, as evidence of the ink and of him." },
      { stage: 2, text: "The ink on my wrist still glows a little when you're near. I've decided that's chemistry, my lord, in both senses.", thought: "It actually does glow. I tested it on three occasions. I'm not telling him the third occasion was in the bath." },
      { stage: 3, text: "Seven desks, all facing one another. Nobody in that room has to look at a wall. I counted again this morning.", thought: "I count them every morning. Like the marks on the copying room wall, except these go up for good reasons." },
      { stage: 3, text: "Miss Chun asked me today what a day off is for. I told her I'm still finding out, and that you're helping.", thought: "He is helping. Every tenth day, my desk is bare and his door is closed. I'm a slow student. He's a patient teacher." },
      { stage: 4, text: "Thirty names returned. One left. I'm told he sells only to strength. Grow, my lord. I'll hold the account open.", thought: "I can buy anything. I can't buy that. For the first time in my life I need something I can't negotiate, and he's the only one who can pay it." },
      { stage: 4, text: "I've written him an eleven-page speech. I suspect I won't need it. I'm keeping it anyway, for the archive of things I was ready to say.", thought: "An archive of speeches I never gave. Most of them are about the Empress. One is about him. That one I'll give eventually. Not yet." },
      { stage: 5, text: "The charter hangs above my bed now. You'll have to explain to visitors why my bedchamber has a legal document framed in it. I shan't.", thought: "Gu Qingcheng belongs to no one. Thirty-one witnesses and his name. I read it every night before I sleep. It's better than any poem." },
      { stage: 5, text: "Miss Xiu has caught her first embezzler. She signed the report with her own name, my lord, and no one's leave.", thought: "No one's leave. When I was her age I signed nothing but other men's ledgers. The world has moved one clause forward. We moved it." },
    ],
  },
};
