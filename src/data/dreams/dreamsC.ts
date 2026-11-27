// Her dream, part C (types.ts): Hua Qian, Zhao Linyu, Liu Qing and Yao Ling, each in her own voice.
import type { Dream } from "./types";

export const DREAMS_C: Record<string, Dream> = {
  // ===================================================================================== HUA QIAN
  huaqian: {
    title: "A Name for Every Number",
    goal: "To buy back the children the burned guild left behind, and give each of them a name and a tree that stays.",
    opening:
      "*Three nights after the guild hall burned, she is on your roof at moonrise with no blade in her hand. She holds a scorched slip of paper instead: a page from the Pavilion's stock book, its edges black.* “Found it. In the ashes.” *Nine numbers in a clerk's tidy hand. Sixty-Three. Seventy. Seventy-Four. The last is Eighty-Eight.* “Trainees. Hall burned. They didn't. Brokers took them.” *She turns the page in her fingers the way she turns a knife.* “Was Forty-One. Picked my own name at fifteen. Off a poem.” *A long silence.* “Want to buy them back. Give them names. Before anyone gives them numbers again.” *She looks past you, up the ridge, toward the ledge where her plum tree grows out of bare rock.* “Planted one tree. Wanted something that stayed.” *Very softly:* “Want nine more. Help me.”",
    steps: [
      {
        title: "Nine Bills of Sale",
        ask: "“Brokers bought the guild's children. Buying them back. Spirit Stones. Enough for nine.”",
        need: { kind: "stones" },
        scene:
          "*The broker's house in the Crimson Gorge smells of lamp oil and fear. Hua Qian sets your purse on his table and says one word.* “Nine.” *He names a price. She lays a plum blossom beside the purse. He names a smaller one.* *They come out in a line, the way the training yard taught them: shoulders square, eyes down, hands where a buyer can see them. The eldest might be fourteen. The youngest, Eighty-Eight, is perhaps seven, and grips a chipped cup like a weapon.* *Hua Qian looks at them for a long time, and you realise she has no idea what to say. Nobody ever said anything to her.* *So you kneel to the smallest one's height and tell them that nobody here is buying anything, that the papers are going in the fire, and that there will be supper.* *Hua Qian burns the bills of sale over the broker's own lamp.* “Walk,” *she tells them.* “Not behind. Beside.” *On the long road home a small hand finds the corner of her sleeve, and she lets it stay there all the way up the mountain.*",
      },
      {
        title: "Rooms With Two Doors",
        ask: "“They won't sleep where they can't see a way out. Rooms in the Shadow Hall. Two doors each.”",
        need: { kind: "building", id: "shadow_hall" },
        scene:
          "*She draws the plan herself, on the back of a cipher ledger: nine small rooms off one corridor, every one with two doors and a window low enough to climb through.* “Yard rooms had one door. Locked outside.” *She taps the drawing.* “Never again.” *The masons think she is mad until they meet her eyes; after that the Shadow Hall's new wing goes up very fast and very square.* *On the first night you find her sitting in the corridor with her back to the wall, petal blade across her knees, listening.* “Asleep. All nine.” *A pause.* “First time. Since the brokers.” *You sit down beside her on the cold boards. For a while neither of you speaks. Somewhere a child turns over and murmurs a number in its sleep, and Hua Qian's hand tightens on the hilt.* “Used to count knives,” *she whispers.* “Now I count breathing.” *Her head comes to rest against your shoulder, which she has never once allowed in a corridor where anyone might see.* “Better count.”",
      },
      {
        title: "Tea at Midnight",
        ask: "“Eighty-Eight won't eat. Won't speak. Sit with me nights. Bring tea. Same as you did.”",
        need: { kind: "time" },
        scene:
          "*Seven nights you sit in the Shadow Hall's little kitchen with a pot of tea and a plate of sweet buns, and seven nights the smallest child watches from the doorway and touches nothing.* *On the eighth night the candle goes out without a breath of wind, and something sharp presses against the back of your neck. A sharpened chopstick, held very steady by a very small hand.* “Attempt one,” *a child's voice whispers.* *Across the table Hua Qian goes absolutely still.* *You take the chopstick gently between two fingers without turning around and ask if Eighty-Eight would like some tea first.* *A long, long silence. Then a cup is pushed across the table, very slowly, and filled.* *Eighty-Eight sits. Eats three buns, very fast. Then looks up at you.* “...Why tea.” *Hua Qian makes a sound you have never heard from her, like a laugh breaking the ice on a pond. She covers her mouth with both hands.* “Same question,” *she manages.* “Same answer. Tell her.”",
      },
      {
        title: "A Railing on the Ledge",
        ask: "“Ledge is too narrow for nine trees and nine children. Wood for a railing and a terrace. Ironwood. Bamboo.”",
        need: { kind: "materials", category: "Timber" },
        scene:
          "*The goat-path up the back of the ridge takes all morning with nine children on it. At the top, her plum tree still grows out of its crack in the rock, its trunk bound against the wind with old blade-wrap.* *You set the posts while she drives the pegs, and the children haul timber up the path in a chain, passing each beam hand to hand without a word, as the yard taught them to pass blades.* *When the railing stands she takes nine cuttings from her tree with the petal blade, one clean cut each.* “Same tree. Nine pieces.” *Each child plants one in the new terrace soil. Each sapling gets a stake, and a binding of her old wraps, torn into strips.* *Seventy asks why the wrap.* “Wind up here,” *Hua Qian says.* “Things need holding. Till they hold themselves.” *Then she glances at you, very quickly, and away again. Later, with the children asleep in a heap on the warm rock, she leans back into your chest.* “Railing's good,” *she murmurs.* “Didn't know I wanted one.”",
      },
      {
        title: "Buns, Badly",
        ask: "“They eat like wolves. Kitchen needs to be bigger. And someone has to teach me buns.”",
        need: { kind: "building", id: "spirit_kitchen" },
        scene:
          "*The Spirit Kitchen's new wing has three ovens, a long table and nine stools. It also has Hua Qian, sleeves rolled, flour to the elbows, glaring at a lump of dough as though it owes her money.* *Her knife-work is perfect. The filling is diced to the width of a hair. The dough, however, has defeated her four times.* “Hands too cold,” *she says darkly.* “Assassin's hands.” *You stand behind her and put your hands over hers and show her how to fold it, slowly, warm palm over cold knuckles.* *She stops breathing for a moment, then remembers how.* “...Cheating.” *The fifth batch comes out lopsided and slightly burnt. Nine children eat every one and pronounce them excellent.* “Liars,” *Hua Qian says, delighted.* *On the kitchen wall, half hidden behind a hanging pan, you notice a column of characters in plum-blossom ink: nine names, chosen from poems, one crossed out and rewritten three times.* *She sees you see it.* “Not finished.” *A pause.* “Nearly.”",
      },
    ],
    celebration: {
      title: "The Naming on the Ledge",
      scene:
        "*Dawn, late in the winter, and every one of the nine plum saplings on the ledge has bloomed at once, white and pink against the bare rock. Half the sect has climbed the goat-path to see it: Shadow Hall watchers in black, the cook with a basket of buns, disciples crowded along the new railing.* *The nine children stand before their trees. They do not stand in a line.* *Hua Qian holds the scorched page from the ashes. She reads the first number aloud, then tears it from the page and drops it into a brazier at her feet.* “Sixty-Three.” *The eldest boy steps forward.* “Qingshan. Green Mountain. Doesn't move. Doesn't fall.” *He touches his sapling and says the name back to her, twice, as if he is afraid it will be taken.* *Seventy becomes Wanxia, Evening Clouds. Seventy-Four becomes Zhiyuan. Number by number the page grows smaller and the brazier brighter, until there is one scrap left.* “Eighty-Eight.” *The smallest girl walks up with her chipped cup still in her hand.* “Chuyue. First Moon.” *Hua Qian's voice goes very quiet.* “Moon over the roof. The night I didn't kill him.” *Chuyue looks at her for a long time.* “What's yours? Your family name?” *“Don't have one.”* *The children confer in whispers. Then Qingshan speaks for all of them.* “Then we're Hua. All of us. You're first.” *For the first time in front of anyone, Hua Qian pulls her mask all the way down. She doesn't speak. She can't. She looks for you over the children's heads and finds you already there, and the last scrap of the stock book burns away with nobody watching it.*",
      glyph: "名",
      boon: "power",
      boonLabel: "The Plum Ledge watch",
      painting:
        "Dawn on a narrow cliff ledge above Cloudpeak: Hua Qian, mask lowered, kneels among nine children and nine young plum trees in white and pink blossom, a scorched page burning in a brazier, the Sovereign behind her and the sect crowded along a new wooden railing.",
    },
    beats: [
      {
        stage: 0,
        title: "Names Out Loud",
        scene:
          "*You find her on the roof with a borrowed book of poems open on her knee, reading under her breath and frowning.* “Most of them are flowers.” *She snaps the book shut.* “Too soft? Children from the yard. Flowers.” *She looks at you sideways.* “You pick names well. Picked mine back to me. Every night.”",
        options: [
          {
            tone: "noble",
            label: "Tell her soft is the point",
            prompt: "Soft is the point. Give them something nobody would ever think to sell.",
            reply: "*She opens the book again, slowly.* “Nobody sells a flower name.” *A pause.* “Wrong. Pavilion did. Sold me one. Didn't stick.” *She runs a finger down the page.* “Picked my own. That stuck.” *She marks three names with her thumbnail.* “Soft, then. And true.”",
            thought: "Soft is the point. Of course it is. He's been soft at me for a year and I'm still here.",
          },
          {
            tone: "charm",
            label: "Suggest ‘Attempt’ as a name",
            prompt: "You could always name one of them Attempt. Keep the family tradition.",
            reply: "*She stares at you.* “Attempt.” *Flat.* *Then her shoulders shake, once, silently.* “Attempt Ninety-Six. Small. Sticky. Eats all the buns.” *She shoves the book at your chest.* “No. Idiot.” *She doesn't take it back for a long time.*",
            thought: "Laughed on a roof. Out loud. Somebody will have heard. Don't care.",
          },
          {
            tone: "intimate",
            label: "Ask what name she would have wanted",
            prompt: "If someone had named you at six, what would you have wanted it to be?",
            reply: "*She is quiet a long while.* “Something you could shout across a yard.” *A pause.* “Never heard my name shouted. Only whispered. Only on contracts.” *She looks at you.* “Say it. Loud.” *You do, across the whole moonlit roof. Somewhere below, a guard drops his spear.* “...Again.”",
            thought: "Hua Qian. Shouted. Rang off the tiles. Nine of them are going to hear that every day.",
          },
        ],
      },
      {
        stage: 1,
        title: "Nine Small Shadows",
        scene:
          "*The candle by your desk goes out without a breath of wind. A blade rests against your shoulder, and Hua Qian's voice says,* “Attempt ninety-seven.” *Then, from the rafters above, nine smaller voices whisper,* “Attempt one,” *one after another, each a beat behind.* *She closes her eyes.* “They follow me. Everywhere. Copying.”",
        options: [
          {
            tone: "charm",
            label: "Applaud the rafters",
            prompt: "*You clap, slowly, at the rafters.* Excellent technique. Far too loud. Come down and have tea.",
            reply: "*Nine children drop to the floor one after another, landing like sacks of rice.* *Hua Qian winces at every thud.* “Too loud,” *she agrees.* “Much training.” *She sits, and the children sit around her in a ring.* “...Tea, then. All of us.”",
            thought: "Praised them. Then fed them. Exactly what he did to me. It works. Annoying.",
          },
          {
            tone: "villain",
            label: "Tell them she's the one to beat",
            prompt: "Whoever gets the blade to her throat first instead of mine gets my sweet buns for a month.",
            reply: "*A ripple of interest in the rafters.* *Hua Qian's eyes narrow at you.* “Traitor.” *Then a small shape drops at her back and she disarms it without turning, lifts it by the collar, and sets it down gently.* “Good,” *she tells the child.* “Too slow. Again tomorrow.” *To you, very dry:* “Buns safe.”",
            thought: "Set them on me. Wicked man. Now they practise on me, not on him. Clever. Much better.",
          },
          {
            tone: "intimate",
            label: "Take her hand on the blade",
            prompt: "*You cover her hand on the hilt with yours.* They copy you because they love you. Let them.",
            reply: "*The blade doesn't move. Her hand under yours does: it turns, and laces its fingers through yours.* “...Love.” *She says it like a word in a foreign cipher.* *From the rafters, nine voices whisper,* “Love.” *Hua Qian presses her forehead to your shoulder.* “They copy everything,” *she mutters.* “Everything.”",
            thought: "Love. Nine of them said it back. I didn't. Not out loud. Not yet.",
          },
        ],
      },
      {
        stage: 2,
        title: "A Basket of Small Knives",
        scene:
          "*Hua Qian drops a basket on your desk. It clatters.* “Confiscated.” *Inside: hairpins filed to points, a spoon ground into a blade, chopsticks, a sharpened comb, thirty-nine pieces in all.* “Hid more than I did. At their age.” *She looks almost proud, and then annoyed at being proud.* “What do I do. Give them back?”",
        options: [
          {
            tone: "noble",
            label: "Say they'll put them down when they feel safe",
            prompt: "Keep them in a box they can see. They'll stop needing them when they stop needing to.",
            reply: "*She considers this for a long time.* “Box with a glass lid.” *A nod.* “In the corridor. Where they can see it. Never locked.” *She picks out the sharpened comb and turns it over.* “Kept mine twenty-two years. You took them off me one at a time.” *A pause.* “Slower is better.”",
            thought: "The knives come off when you stop being afraid. Took me twenty-three. They'll be faster. They have him.",
          },
          {
            tone: "villain",
            label: "Suggest teaching them to hide them better",
            prompt: "Thirty-nine found. Clearly they need lessons in hiding them properly.",
            reply: "*Her mouth twitches.* “Terrible man.” *She sifts through the basket.* “Comb was good. Spoon was lazy.” *She pockets three.* “Lessons, then. In hiding. Not in using.” *A beat.* “Don't tell the cook about the spoons.”",
            thought: "He wanted them good at it. Good at hiding is good at living. Still. Not the spoons.",
          },
          {
            tone: "charm",
            label: "Pick up the comb and run it through her hair",
            prompt: "*You pick up the sharpened comb and, carefully, run it through her hair.* It still works as a comb.",
            reply: "*She goes very still under it.* *The comb catches a tangle, and you work it free, very slowly.* “...Dangerous,” *she says.* “Could cut you.” *She doesn't move away. When you finish she takes the comb, looks at it, and tucks it into her own hair.* “Keeping this one.”",
            thought: "Nobody combs an assassin's hair. Too close to the throat. He did it anyway. Keeping the comb.",
          },
        ],
      },
      {
        stage: 2,
        title: "Her Seat at Tea",
        scene:
          "*At the evening tea Chuyue, the smallest, the one who was Eighty-Eight, has climbed into your lap and fallen asleep there with a bun in her fist. Hua Qian sits across the table with her arms folded.* “My seat.” *Flat.* “Was my seat. Your knee.” *She glares at the sleeping child, who is seven.* “Usurper.”",
        options: [
          {
            tone: "charm",
            label: "Offer her the other knee",
            prompt: "I have two knees. The other one's been waiting all evening.",
            reply: "*She looks at the other knee. Looks at you. Looks at the sleeping child.* “...Fair.” *She comes around the table and sits, very carefully, so as not to wake Chuyue, and leans her head on your shoulder.* “Still my seat,” *she mutters.* “She's borrowing.”",
            thought: "Jealous of a seven-year-old. Over a knee. Shen Lian would laugh. Don't care. Good knee.",
          },
          {
            tone: "noble",
            label: "Tell her the child learned it from her",
            prompt: "She saw you do it. She thinks this is where safe is.",
            reply: "*Hua Qian's folded arms loosen.* “Saw me?” *She looks at the child for a long time.* “...Yes. It is.” *She reaches across and takes the bun out of the small fist before it falls, and eats it herself.* “Fine. Share. Tonight.”",
            thought: "Safe is his knee. I taught her that without a word. Didn't know I could teach anything but killing.",
          },
          {
            tone: "intimate",
            label: "Promise her the seat later, alone",
            prompt: "Tonight she has the knee. Later, you have everything else.",
            reply: "*Her eyes darken, slowly, above the cup.* “Everything.” *She sips.* “Noted.” *She does not stop looking at you for the rest of tea, and when the children are carried off to bed she is already waiting in your rafters.* “Seat,” *she says, from the dark.* “Mine now.”",
            thought: "He bargained for my patience with a promise. He keeps promises. Very patient tonight.",
          },
        ],
      },
      {
        stage: 3,
        wed: true,
        title: "The Roof, Married",
        scene:
          "*Full moon. You find her on the roof where she used to wait to kill you, lying on the warm tiles with her hands behind her head.* “Ledge done. Children asleep. Nobody to watch.” *She turns her head.* “Wife now. Can lie on roofs with my husband. Allowed.” *She pats the tiles beside her.*",
        options: [
          {
            tone: "intimate",
            label: "Lie down beside her and stay till dawn",
            prompt: "*You lie down beside her on the tiles.* Then let's stay up here until the moon goes down.",
            reply: "*She rolls onto her side and fits herself against you, one leg over yours, cold nose in your neck.* *Later her hand finds the knot of your sash, and the roof tiles are not as uncomfortable as they look.* *At dawn she is still there, hair full of moonlight and plum petals.* “Roof's warmer,” *she murmurs.* “Now.”",
            thought: "Used to wait up here with a knife. Now I wait up here with a husband. Better roof.",
          },
          {
            tone: "charm",
            label: "Ask what attempt this is",
            prompt: "And what attempt is this, wife?",
            reply: "*A long pause.* “Stopped counting. At the wedding.” *She props herself on one elbow and looks down at you.* “...Lie. Hundred and twelve.” *She kisses you once, very precisely, exactly where the blade used to rest.* “Hundred and thirteen.”",
            thought: "Said I stopped counting. Still counting. Will count until I'm old. Every one a success.",
          },
          {
            tone: "noble",
            label: "Tell her the children will copy this too",
            prompt: "You know they'll copy this too. Nine children asleep on roofs all over the mountain.",
            reply: "*She closes her eyes.* “...Yes.” *A breath.* “Good.” *She tucks herself into your side.* “Roofs were where I hid. If they lie on roofs because they're happy, that's...” *She doesn't finish. Her hand finds yours on the tiles.* “That's the whole thing. Isn't it.”",
            thought: "Wanted them to have roofs to be happy on. Not to hide on. He saw it before I said it.",
          },
        ],
      },
      {
        stage: 4,
        title: "Somebody Else's Buns",
        scene:
          "*You come into the Spirit Kitchen to find the nine children gathered round {other}, who has brought a basket of perfect golden sweet buns and is being adored. Hua Qian stands at the far oven with her own lopsided batch, burnt on one side, saying nothing at all.* *She catches your eye.* “Hers are round.”",
        options: [
          {
            tone: "intimate",
            label: "Take one of hers, the burnt side first",
            prompt: "*You walk past the golden basket, take one of hers and bite into the burnt side.* I like these better.",
            reply: "*She watches you chew.* “Burnt.” *You nod and take another.* *Something unclenches in her shoulders.* “Liar.” *She takes the bun from your hand, bites where you bit, and hands it back.* “...Good liar. Keep lying.”",
            thought: "He walked past the round ones. Everyone saw. Mine are still burnt. Doesn't matter now.",
          },
          {
            tone: "noble",
            label: "Point out the children learned to eat from her",
            prompt: "Look who they're carrying hers to. They're saving yours for last.",
            reply: "*She looks. Chuyue is quietly filling her pockets from the burnt tray, the way children hide the food that matters most.* *Hua Qian's face does something complicated.* “...Saving mine.” *She turns back to the oven.* “Next batch. Rounder. For them.”",
            thought: "They save mine. Like the yard taught: hide the food you love. They love mine. Burnt. Still.",
          },
          {
            tone: "villain",
            label: "Suggest she poison the next round with sugar",
            prompt: "Attempt thirteen was sugar in my tea. You could do the same to her basket.",
            reply: "*The ghost of a smile.* “Three spoons.” *She glances at {other}, considering, then shakes her head.* “No. She's kind to them.” *A sigh.* “Annoying. Can't hate kind.” *She hands you a burnt bun.* “Eat. Loyalty test.”",
            thought: "Could have sugared her. Didn't. Getting soft. He likes soft. Fine.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "Talked Too Much",
        scene:
          "*The night after the naming she lies face down across your bed, fully dressed, boots still on.* “Nine names.” *Muffled, into the quilt.* “Said them all. Out loud. In front of people. Throat hurts.” *She turns her head.* “Most I've talked. In my life. One morning.”",
        options: [
          {
            tone: "intimate",
            label: "Take her boots off for her",
            prompt: "*You sit on the edge of the bed and unlace her boots, one and then the other.* Then don't say anything else tonight.",
            reply: "*She lets you. Both boots, and the knife in the left one, and the one in the right.* *When you lie down she curls into you without a word.* *Much later, almost asleep, she whispers nine names, slowly, one after another, like counting.* *Then a tenth: yours.*",
            thought: "Counted them to sleep. Ten names now. His at the end. Always at the end. Where it holds.",
          },
          {
            tone: "charm",
            label: "Tell her she was eloquent",
            prompt: "You were very eloquent. Nearly six words at a time, some of them.",
            reply: "*One eye opens.* “Seven. Once.” *She closes it again.* “Qingshan. Green Mountain. Doesn't move. Doesn't fall. Seven words.” *A pause.* “Practised that one. Forty times.” *She pulls the quilt over her head.* “Don't tell.”",
            thought: "Practised in the rafters for a month. He knew. He always knows. Still made me say it.",
          },
          {
            tone: "noble",
            label: "Tell her she gave them what no one gave her",
            prompt: "You gave them the thing nobody ever gave you. You should be proud.",
            reply: "*A long silence from the quilt.* “...Somebody gave it me.” *She rolls over and looks at you.* “Late. But yes.” *She reaches up and touches your face, once.* “Proud of you too. For the tea.”",
            thought: "Nobody gave me a name. He gave me a reason to keep the one I picked. Same gift. Different shape.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        wed: true,
        title: "Whose Family",
        scene:
          "*She drops from the rafters and sits on your desk, legs crossed.* “Chuyue asked. If we're Hua, whose are you?” *She examines her fingernails.* “Said: his.” *A pause.* “She asked if that makes you Hua too. Or me {surname}.” *She looks at you sideways.* “Didn't know. Married. Never had a family name to give up.”",
        options: [
          {
            tone: "intimate",
            label: "Tell her she can have both",
            prompt: "You can be both. Hua for them, {surname} for me. Nobody's counting.",
            reply: "*She tries it under her breath, as if testing an edge.* “{surname} Hua Qian.” *Then again, slower.* *Her ears are pink.* “Long.” *She leans down and kisses you on the forehead.* “Keeping it. Both. Greedy.”",
            thought: "Two family names. Had none for twenty-eight years. Now I'm rich. Don't tell the Vault woman.",
          },
          {
            tone: "charm",
            label: "Offer to become a Hua yourself",
            prompt: "Then I'll be a Hua. Sovereign of Cloudpeak, youngest member of the Hua family.",
            reply: "*She stares at you.* “Youngest.” *A slow, wicked smile.* “Then you do chores. Rafters on Thursday. Bun duty.” *She hops off the desk.* “Telling the children. They'll be unbearable.”",
            thought: "He'd do it. Join a family of ten orphans with one name between them. Would. Mad man. Mine.",
          },
          {
            tone: "noble",
            label: "Say the name is less important than the door",
            prompt: "Tell her names are for the wall. What makes a family is the door that's always open.",
            reply: "*She considers that.* “Two doors.” *A nod.* “Every room.” *She slips off the desk and goes to the window.* “Told her that. Before. Didn't know I knew it.” *She looks back once.* “Still taking your name. Later. When I'm ready.”",
            thought: "Two doors in every room. That's a family. He said it. I built it. Both.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        title: "Qingshan Wants a Blade",
        scene:
          "*Hua Qian finds you on the drill court, arms folded.* “Qingshan wants knives. Real ones. Taught.” *Her jaw is tight.* “Said no. He said I'm a hypocrite.” *A pause.* “He's right.” *She looks at you, and for once she isn't sure.* “You decide.”",
        options: [
          {
            tone: "noble",
            label: "Say yes, to guard, never for hire",
            prompt: "Teach him. To guard the ledge, never for anyone's purse. That's the difference you can give him.",
            reply: "*She is quiet a long time.* “Blade's not the poison. Contract was.” *A slow nod.* “Guard only. Never paid.” *She turns toward the drill court, where a tall boy is waiting, pretending not to.* “...Wooden ones first. For a year.” *She looks back at you.* “Thank you. For deciding with me. Not for me.”",
            thought: "He gave it back to me in the end. Made me choose. Chose right. Think so. Hope so.",
          },
          {
            tone: "intimate",
            label: "Ask what she's really afraid of",
            prompt: "What are you actually afraid of? That he'll be good at it?",
            reply: "*Her arms drop.* “...That he'll like it.” *Very quiet.* “I liked it. Long time. Being good at it.” *She looks at her hands.* “Then you. Then them.” *You take both her hands in yours. After a moment she nods.* “Wooden blades. I teach. You watch. Both of us.”",
            thought: "Said the worst thing out loud. He didn't flinch. Never flinches. That's why I can teach the boy.",
          },
          {
            tone: "charm",
            label: "Offer yourself as the practice target",
            prompt: "Teach him. I'll be his target. I've had a great deal of practice at not dying.",
            reply: "*The corner of her mouth lifts.* “Hundred and twenty attempts. All failed.” *She considers.* “Good teacher. You.” *She turns and calls across the court.* “Qingshan. Wooden blade. Him. Go.” *The boy charges. You catch the blade between two fingers. Hua Qian sighs.* “...Tea after. Every time. Mad family.”",
            thought: "He'll teach the boy what he taught me: that the target can pour you tea. Best lesson I ever had.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        wed: true,
        title: "Morning, Not Counting",
        scene:
          "*You wake slowly. There is a plum blossom on the pillow, and Hua Qian beside it, propped on one elbow, bare shoulder in the early light, watching you.* “Woke up. Didn't count.” *She sounds surprised.* “Knives. Breathing. Doors. Nothing.” *A pause.* “Just looked at you.”",
        options: [
          {
            tone: "intimate",
            label: "Pull her back under the quilt",
            prompt: "*You pull her back down under the quilt.* Then keep looking. It's early.",
            reply: "*She comes, warm and unhurried, and does not reach for any blade at all.* *Somewhere outside, nine children are being noisy on a cliff. Neither of you moves for a long time.* “Late for training,” *she murmurs eventually, against your throat.* “Don't care. They'll copy us.”",
            thought: "Lay in bed past dawn. With my husband. Ten years ago I'd have been killed for that. Today I'm late.",
          },
          {
            tone: "charm",
            label: "Ask if she's gone soft",
            prompt: "Not counting? I think the Blood-Lotus's best blade has gone soft.",
            reply: "*In one movement she has you on your back and a hand at your throat, light as a petal.* “Soft.” *She leans close.* “Still fastest on the mountain.” *Her hand slides from your throat to your chest.* “...Soft for one. Nobody else. Clear?”",
            thought: "Soft for him. Hard for anyone who comes near the ledge. Both true. Both me.",
          },
          {
            tone: "noble",
            label: "Tell her this is what peace looks like",
            prompt: "This is what it looks like, when nothing's hunting you any more.",
            reply: "*She thinks about it a long time, cheek on your chest.* “Quiet.” *A pause.* “Thought quiet meant someone coming.” *She listens to your heart.* “Means nobody coming. Just you. Staying.” *She closes her eyes.* “Like it.”",
            thought: "Quiet used to mean danger. Now it means him breathing. I'll get used to it. Already am.",
          },
        ],
      },
    ],
    notes: [
      { stage: 0, text: "*A note pinned under your teacup with a plum blossom:* “Broker's name: Old Ku. Gorge market. Nine on his books. Don't go without me.”", thought: "He'd go alone, pay double and be polite about it. I want to watch Old Ku sweat." },
      { stage: 0, text: "“Read a whole book of poems. Most names are flowers. Marked eleven. Need nine.”", thought: "Two too many. Can't choose. Never had trouble choosing a target. Names are harder." },
      { stage: 1, text: "“Nine asleep. Lined up like the yard. Moved them apart. They moved back. Let them.”", thought: "They sleep in a line because the line is safe. I did that once. I'll stop moving them." },
      { stage: 1, text: "“Seventy asked if you're the target. Said yes. She asked why you're alive. Said: tea.”", thought: "She didn't understand. Neither did I, the first time. She will." },
      { stage: 2, text: "“Two doors per room. They sleep now. All night. I don't. Come watch the corridor with me.”", thought: "I don't need company to watch a door. I want it. New feeling. Writing it down." },
      { stage: 2, text: "“Eighty-Eight said ‘why tea’ again. Four times today. Progress.”", thought: "Four words a day by spring. Ten by summer. She'll talk more than me by autumn. Good." },
      { stage: 3, text: "“Railing holds. Sixty-Three tested it. Whole weight. Over the edge. Caught him. He's grounded.”", thought: "Heart stopped. Hasn't done that since the third moon. Caught him anyway." },
      { stage: 3, text: "“Cuttings took. Nine green tips. Checked them four times. Don't laugh.”", thought: "Five times. Not telling him five." },
      { stage: 4, text: "“Burned forty buns. Children ate them all. Said good. Liars. Raising liars.”", thought: "Raising liars who lie to be kind. Never met one before him. Now there are ten." },
      { stage: 4, text: "“Names on the kitchen wall. Plum ink. Don't read them yet. Mean it.”", thought: "He won't. He'll stand right in front of that wall and not read it. That's why he gets to hear them first." },
      { stage: 5, text: "“Nine names. Nine trees. One ledge. Still there this morning. Checked.”", thought: "Will check every morning. Until they're old. Something that stays." },
      { stage: 5, text: "“Chuyue drew you. Big head. Teacup. Very good likeness. Framed it.”", thought: "Hung it where I can see it from the rafters. Don't tell him which rafter." },
    ],
  },
};
