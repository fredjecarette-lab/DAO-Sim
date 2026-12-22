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
          "*The broker's house in the Crimson Gorge smells of lamp oil and fear. Hua Qian sets your purse on his table and says one word.* “Nine.” *He names a price. She lays a plum blossom beside the purse. He names a smaller one.* *They come out in a line, the way the training yard taught them: shoulders square, eyes down, hands where a buyer can see them. The eldest might be fourteen. The youngest, Eighty-Eight, is perhaps seven, and grips a chipped cup like a weapon.* *Hua Qian's hand drifts to her wrist-sheath, the one place it knows to go, and you realise she has no idea what to say. Nobody ever said anything to her.* *So you kneel to the smallest one's height and tell them that nobody here is buying anything, that the papers are going in the fire, and that there will be supper.* *Hua Qian burns the bills of sale over the broker's own lamp.* “Walk,” *she tells them.* “Not behind. Beside.” *On the long road home a small hand finds the corner of her sleeve, and she lets it stay there all the way up the mountain.*",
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
          "*Seven nights you sit in the Shadow Hall's little kitchen with a pot of tea and a plate of sweet buns, and seven nights the smallest child watches from the doorway and touches nothing.* *On the eighth night the candle goes out without a breath of wind, and something sharp presses against the back of your neck. A sharpened chopstick, held very steady by a very small hand.* “Attempt one,” *a child's voice whispers.* *Across the table Hua Qian goes absolutely still.* *You take the chopstick gently between two fingers without turning around and ask if Eighty-Eight would like some tea first.* *A long, long silence. Then a cup is pushed across the table, very slowly, and filled.* *Eighty-Eight sits. Eats three buns, very fast. Then looks up at you.* “...Why tea.” *Hua Qian makes a sound like a laugh breaking the ice on a pond, the one you have heard from her a handful of times and never in front of a child. She covers her mouth with both hands.* “Same question,” *she manages.* “Same answer. Tell her.”",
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
        "*Dawn, late in the winter, and every one of the nine plum saplings on the ledge has bloomed at once, white and pink against the bare rock. Half the sect has climbed the goat-path to see it: Shadow Hall watchers in black, the cook with a basket of buns, disciples crowded along the new railing.* *The nine children stand before their trees. They do not stand in a line.* *Hua Qian holds the scorched page from the ashes. She reads the first number aloud, then tears it from the page and drops it into a brazier at her feet.* “Sixty-Three.” *The eldest boy steps forward.* “Qingshan. Green Mountain. Doesn't move. Doesn't fall.” *He touches his sapling and says the name back to her, twice, as if he is afraid it will be taken.* *Seventy becomes Wanxia, Evening Clouds. Seventy-Four becomes Zhiyuan. Number by number the page grows smaller and the brazier brighter, until there is one scrap left.* “Eighty-Eight.” *The smallest girl walks up with her chipped cup still in her hand.* “Chuyue. First Moon.” *Hua Qian's voice goes very quiet.* “Moon over the roof. The night I didn't kill him.” *Chuyue studies her over the chipped cup, the way the children study a buyer.* “What's yours? Your family name?” *Hua Qian shakes her head.* “Don't have one.” *The children confer in whispers. Then Qingshan speaks for all of them.* “Then we're Hua. All of us. You're first.” *In front of the whole sect, with no kiss to hide behind, Hua Qian pulls her mask all the way down and leaves it there. She doesn't speak. She can't. She looks for you over the children's heads and finds you already there, and the last scrap of the stock book burns away with nobody watching it.*",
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
          "*You find her on the roof with a borrowed book of poems open on her knee, reading under her breath and frowning.* “Most of them are flowers.” *She snaps the book shut.* “Too soft? Children from the yard. Flowers.” *She looks at you sideways.* “You say mine right. Every time. Nobody did, before.”",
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
            reply: "*She stares at you.* “Attempt.” *Flat.* *Then her shoulders shake, once, silently.* “Attempt Ninety-Six. Small. Sticky. Eats all the buns.” *She shoves the book at your chest.* “No. Idiot.” *She doesn't take it back. Her hand stays on it, flat, over your heart.*",
            thought: "Laughed on a roof. Out loud. Somebody will have heard. Don't care.",
          },
          {
            tone: "intimate",
            label: "Ask what name she would have wanted",
            prompt: "If someone had named you at six, what would you have wanted it to be?",
            reply: "*She says nothing, which from her is a full sentence.* “Something you could shout across a yard.” *A pause.* “Never heard my name shouted. Only whispered. Only on contracts.” *She looks at you.* “Say it. Loud.” *You do, across the whole moonlit roof. Somewhere below, a guard drops his spear.* “...Again.”",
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
            reply: "*She counts the combs on the cloth with one finger. Twice.* “Box with a glass lid.” *A nod.* “In the corridor. Where they can see it. Never locked.” *She picks out the sharpened comb and turns it over.* “Kept mine twenty-two years. You took them off me one at a time.” *A pause.* “Slower is better.”",
            thought: "The knives come off when you stop being afraid. Took me twenty-three knives and one man. They'll be faster. They have him.",
          },
          {
            tone: "villain",
            label: "Suggest teaching them to hide them better",
            prompt: "Thirty-nine found. Clearly they need lessons in hiding them properly.",
            reply: "*Her mouth twitches.* “Terrible man.” *She sifts through the basket.* “Comb was good. Spoon was lazy.” *She pockets three.* “Lessons, then. In hiding. Not in using.” *A single blink.* “Don't tell the cook about the spoons.”",
            thought: "He wanted them good at it. Good at hiding is good at living. Still. Not the spoons.",
          },
          {
            tone: "charm",
            label: "Pick up the comb and run it through her hair",
            prompt: "*You pick up the sharpened comb and, carefully, run it through her hair.* It still works as a comb.",
            reply: "*Her hand goes for a blade that isn't there, then lies flat on her knee.* *The comb catches a tangle, and you work it free, very slowly.* “...Dangerous,” *she says.* “Could cut you.” *She doesn't move away. When you finish she takes the comb, looks at it, and tucks it into her own hair.* “Keeping this one.”",
            thought: "Nobody combs an assassin's hair. Too close to the throat. He did it anyway. Keeping the comb.",
          },
        ],
      },
      {
        stage: 2,
        title: "Her Seat at Tea",
        scene:
          "*At the evening tea Eighty-Eight, the smallest, has climbed into your lap and fallen asleep there with a bun in her fist. Hua Qian sits across the table with her arms folded.* “My seat.” *Flat.* “Was my seat. Your knee.” *She glares at the sleeping child, who is seven.* “Usurper.”",
        options: [
          {
            tone: "charm",
            label: "Offer her the other knee",
            prompt: "I have two knees. The other one's been waiting all evening.",
            reply: "*She looks at the other knee. Looks at you. Looks at the sleeping child.* “...Fair.” *She comes around the table and sits, very carefully, so as not to wake the child, and leans her head on your shoulder.* “Still my seat,” *she mutters.* “She's borrowing.”",
            thought: "Jealous of a seven-year-old. Over a knee. Whole mountain would laugh. Don't care. Good knee.",
          },
          {
            tone: "noble",
            label: "Tell her the child learned it from her",
            prompt: "She saw you do it. She thinks this is where safe is.",
            reply: "*Hua Qian's folded arms loosen.* “Saw me?” *She looks the child over, boots to bun, the way she once measured a room for exits.* “...Yes. It is.” *She reaches across and takes the bun out of the small fist before it falls, and eats it herself.* “Fine. Share. Tonight.”",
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
            reply: "*Her fingers walk your ribs, one, two, three, and stop.* “Stopped counting. At the wedding.” *She props herself on one elbow and looks down at you.* “...Lie. Hundred and twelve.” *She kisses you once, very precisely, exactly where the blade used to rest.* “Hundred and thirteen.”",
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
            reply: "*She looks. Eighty-Eight is quietly filling her pockets from the burnt tray, the way children hide the food that matters most.* *Hua Qian's hand, floured to the wrist, closes on nothing.* “...Saving mine.” *She turns back to the oven.* “Next batch. Rounder. For them.”",
            thought: "They save mine. Like the yard taught: hide the food you love. They love mine. Burnt. Still.",
          },
          {
            tone: "villain",
            label: "Suggest she poison the next round with sugar",
            prompt: "Attempt thirteen was sugar in my tea. You could do the same to her basket.",
            reply: "*One corner of her mouth moves. For Hua Qian, a grin.* “Three spoons.” *She glances across the kitchen, considering, then shakes her head.* “No. She's kind to them.” *A sigh.* “Annoying. Can't hate kind.” *She hands you a burnt bun.* “Eat. Loyalty test.”",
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
            thought: "Two family names. Had none for twenty-eight years. Now I'm rich.",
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
            reply: "*She looks at her own hands, front and back, as if counting them.* “Blade's not the poison. Contract was.” *A slow nod.* “Guard only. Never paid.” *She turns toward the drill court, where a tall boy is waiting, pretending not to.* “...Wooden ones first. For a year.” *She looks back at you.* “Thank you. For deciding with me. Not for me.”",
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
            reply: "*Nothing moves but her eyes.* “Hundred and twenty attempts. All failed.” *She considers.* “Good teacher. You.” *She turns and calls across the court.* “Qingshan. Wooden blade. Him. Go.” *The boy charges. You catch the blade between two fingers. Hua Qian sighs.* “...Tea after. Every time. Mad family.”",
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
            reply: "*She comes, warm and unhurried, and does not reach for any blade at all.* *Somewhere outside, nine children are being noisy on a cliff. Neither of you moves through two bells for morning drill.* “Late for training,” *she murmurs eventually, against your throat.* “Don't care. They'll copy us.”",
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
            reply: "*She counts your heartbeats under her cheek, lips moving, before she answers.* “Quiet.” *A pause.* “Thought quiet meant someone coming.” *She listens to your heart.* “Means nobody coming. Just you. Staying.” *She closes her eyes.* “Like it.”",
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

  // ===================================================================================== ZHAO LINYU
  zhaolinyu: {
    title: "The Mended Bowl",
    goal: "To reopen her father's first market stall under his old brass seal, as a counter that lends to the people luck forgot.",
    opening:
      "*A week after she drew the red line through her father's name, Zhao Linyu comes to your study without her abacus. She sets two things on your desk: the worn brass seal from his first stall, and a cheap clay bowl broken cleanly into three pieces.* “His last unfinished job. He meant to mend it with gold lacquer the week the luck started.” *She fits the pieces together. They hold for a breath, then fall apart.* “The Vault lends to princes and sects. Nobody lends to a widow with one bad harvest, or a smith whose forge has cracked, except men who take their houses for it.” *Click: she has found a stray abacus bead in her sleeve after all.* “I want Father's stall back. Old Bowl Lane, two paces wide. A counter for the people Heaven never smiles on, at a rate that lets them mend.” *Her sentences go short.* “Not the Vault. Mine. With you.”",
    steps: [
      {
        title: "The Lease on Old Bowl Lane",
        ask: "“The lease on Father's old stall is for sale. Seed capital, Sovereign, and no haggling on my behalf.”",
        need: { kind: "stones" },
        scene:
          "*Old Bowl Lane is narrower than she remembers and smells of fish, because a fishmonger has held the stall for ten years. He names his price for the lease. You watch Zhao Linyu's hand drift toward her abacus, out of a lifetime's habit.* *Then it stops.* “Done,” *she says.* “Full price.” *The fishmonger nearly drops his cleaver. In the whole Metropolis no one has ever heard of the Golden Vault's heiress paying full price for anything.* *She counts your stones onto his board herself, very neatly, and while she counts, a bent old woman at the dumpling stall next door squints across at her and drops her ladle.* “Little Stamp?” *Linyu goes scarlet to the ears.* “Auntie Pan.” *The old woman is round the counter in a moment, flour-handed, holding Linyu's face.* “Little Stamp who stamped my cat! Look at you, all in gold!” *Linyu turns to you, helpless, a grown woman being patted like a child in front of her business partner.* “Not one word, Sovereign,” *she says.* “Not one. I'm warning you. It's in the contract.”",
      },
      {
        title: "Honest Scales",
        ask: "“Honest scales need honest metal. Spirit iron or jade ore, Sovereign, nothing that's ever passed through a lucky hand.”",
        need: { kind: "materials", category: "Ore" },
        scene:
          "*You cast the scales together in the Artifact Forge, late at night, because she will not let a smith she has not audited touch them. She works the bellows with her sleeves tied back and soot on her nose, and tells you about her father's scales: honest for twenty years, until a lucky young man bought a cracked cup off them for a copper and sold it on for a city.* “They weren't wrong. They weighed the cup. They just couldn't weigh Heaven's thumb on the pan.” *When the metal cools she sets the beam on its post and tests it: a copper, a hairpin, a grain of rice. It settles true every time, and stays.* “There,” *she says, and her voice catches.* *You put a folded note in one pan. She frowns and reads it: it is your first letter to her, the one about the ledger. It outweighs her hairpin.* “That's not a measure of anything,” *she says, and doesn't take it out of the pan. Later you find it in the strongbox, the only thing in there.*",
      },
      {
        title: "Market Day, and Nobody Comes",
        ask: "“Sit behind the counter with me on market days. No one trusts a new lender. They'll trust a patient one.”",
        need: { kind: "time" },
        scene:
          "*The first market day, nobody comes. Nor the second. Folk pass the little stall in Old Bowl Lane, read the sign, and hurry on, because in their experience a lender's sign is a trap with paint on it.* *So you sit with her. You mend secondhand bowls with gold lacquer, a craft she learned at four and has not touched in twenty-five years, and she teaches it to you badly, impatiently, and then very patiently indeed.* *On the fifth market day a thin woman from the ridge stops at the counter. You know her: she sold the sect's kitchen its dear ginger.* “The bad frost took my rows,” *she says.* “I need seed. I've nothing to put up.” *Linyu reaches for the paper, writes three lines in plain words, no figures hidden, and turns it round so the woman can read it.* “Can you read it? Good. Then you know exactly what you owe and when. If the frost comes again, you come and tell me before you tell anyone else.” *When the woman has gone she sits very still.* “First one,” *she says.* “Father would have stamped it twice.”",
      },
      {
        title: "A Counter at the Gate",
        ask: "“Mountain folk won't walk to the Metropolis to borrow. Raise the Mountain Gate higher and I'll set a counter beside it.”",
        need: { kind: "building", id: "grand_gate" },
        scene:
          "*The Grand Mountain Gate rises higher, and beside it, in a little lacquered booth, stands the second counter of the Mended Bowl: the same honest scales in miniature, the same three-line contracts, and a clerk Linyu has made to promise, in writing, never to use a word a farmer would not know.* *The valley comes slowly, then all at once. A charcoal burner. Two sisters who weave. A smith whose forge split in the cold.* *On the tenth day an old farmer climbs up to the counter with a sack on his shoulder and sets it down.* “My loan. Paid early. It's millet. I've no silver.” *The clerk looks at Linyu in panic. Linyu looks at the sack.* *Then she opens the ledger and, in her finest hand, writes a new column heading: Repaid in Millet.* “Weigh it on the scales,” *she tells the clerk.* “Pay him the market rate against his debt, and the difference in coin.” *The farmer walks away jingling. She closes the book and catches you smiling.* “Don't,” *she says.* “It's sound practice. It's not sentiment.” *She is smiling too.*",
      },
      {
        title: "Gold for the Cracks",
        ask: "“Father's bowl is still in three pieces. Something precious to grind into the lacquer: pearls, or rarer. Nothing cheap.”",
        need: { kind: "materials", category: "Treasure" },
        scene:
          "*She grinds the pearls herself, at the counter in Old Bowl Lane after the lamps are out, until the powder is fine as smoke. Then she mixes it into the gold lacquer and lays out her father's broken bowl on a square of silk.* “I've mended two hundred bowls this season,” *she says.* “I've been practising on them. For this.” *Her hands are not quite steady, so you hold the pieces while she paints the seams, slowly, the way he showed a four-year-old girl who only wanted to stamp things.* *Three pieces. Two seams. A long silence while the lacquer takes.* *When you let go, it holds. The cracks shine across the plain clay like two rivers of light.* “He said a mended bowl is worth more than a new one,” *she whispers.* “I thought he was a terrible businessman.” *She turns it in the lamplight, gilded fingerprints all over the rim.* “He was. He was also right.” *Then she sets it down, very carefully, and puts her face against your shoulder, and the Golden Vault's heiress weeps for her father in a two-pace stall that smells faintly of fish.*",
      },
    ],
    celebration: {
      title: "The Mended Bowl Opens Its Doors",
      scene:
        "*Old Bowl Lane has never been so crowded. Lanterns hang from every awning, Auntie Pan has made dumplings enough for a garrison, and the Vault's own spearmen stand guard, faintly bewildered, over a stall two paces wide.* *Over the counter hangs a new board, carved by the smith whose forge the Mended Bowl paid to fix: a bowl, with two gold cracks.* *They come with their papers in their hands. The widow from the ridge, in ginger and silver. The two weaving sisters. The old farmer with another sack of millet, because he has decided he likes paying in millet. A charcoal burner, a cobbler, a boy who borrowed for a fishing net and caught a carp the size of his arm and has brought it to show.* *Each one sets a repaid contract on the counter. Each time, Zhao Linyu inks her father's brass seal, presses it firmly, and says the same two words in the same voice:* “Paid. Thank you.” *Her clerks have never seen her thank a borrower. One of them has to sit down.* *At the end of the day she lifts the mended bowl from its place on the counter, fills it with wine, and holds it up so the whole lane can see the gold seams catch the lantern light.* “My father lost everything to luck,” *she says.* “This stall lends to people who never had any. If you're broken, come here. We mend.” *The lane roars. Auntie Pan cries into her apron.* *Linyu drinks, then hands the bowl to you, and under the noise she says it short and plain, with no figures at all:* “Thank you. For sitting with me while nobody came.”",
      glyph: "繕",
      boon: "gather",
      boonLabel: "The Mended Bowl's repayments in kind",
      painting:
        "A lantern-hung market lane in the Jade Metropolis at dusk: Zhao Linyu in gold silk raises a plain clay bowl seamed with gold behind a tiny wooden stall, the Sovereign beside her, farmers, weavers, an old dumpling seller and a boy with a huge carp crowding the counter.",
    },
    beats: [
      {
        stage: 0,
        title: "A Column Headed ‘Losses’",
        scene:
          "*She is drafting the stall's first ledger at your desk, frowning.* “Every account needs a column for losses, Sovereign. Bad debts. Frost. Fire.” *She writes it, then pauses, brush lifted, and adds beneath it in smaller characters:* Losses I Expect to Enjoy. *She looks up.* “That's a joke. Probably.”",
        options: [
          {
            tone: "charm",
            label: "Ask to be entered in that column",
            prompt: "Put me in it. Market days spent sitting with you, for no return at all.",
            reply: "*She considers you, brush poised.* “The Sovereign's time. Valued at…” *Click, from somewhere.* “I can't value it. I never could.” *She writes your name in the column anyway.* “Entered. At a loss I fully expect to enjoy. Don't make me regret it.”",
            thought: "He asked to be a loss. A man asked to cost me. I'll frame this page next to the receipt.",
          },
          {
            tone: "noble",
            label: "Say a lender who expects losses is an honest one",
            prompt: "A lender who plans for losses is planning to be kind. That's not a joke.",
            reply: "*Her abacus beads, mid-click, stop.* “Father never had one. He thought he'd never need it.” *She underlines it, once.* “All right. Not a joke. A budget for mercy.” *A pause.* “Don't tell my clerks I said ‘mercy’. They'll want raises.”",
            thought: "A budget for mercy. I'm going to write that on the stall's wall in very small characters.",
          },
          {
            tone: "villain",
            label: "Suggest charging the lucky boys double to cover it",
            prompt: "Cover it by charging every lucky young master in the Metropolis double.",
            reply: "*Her eyes light.* “Oh, Sovereign.” *She writes in the margin with relish.* “A luck surcharge. Payable by anyone Heaven has ever smiled on.” *Click, click.* “It's petty, vindictive and entirely sound. I'm adding it to the Vault's rates tomorrow.”",
            thought: "Make Heaven's darlings pay for the widows. I've never loved a man's wickedness so much.",
          },
        ],
      },
      {
        stage: 1,
        title: "Little Stamp",
        scene:
          "*Auntie Pan's voice carries the whole length of Old Bowl Lane.* “Little Stamp! Your young man's here!” *Zhao Linyu, mid-negotiation with a carpenter, closes her eyes.* *When she opens them you are standing at the counter, smiling.* “Don't,” *she says.* “I know exactly what you're about to call me.”",
        options: [
          {
            tone: "charm",
            label: "Call her Little Stamp",
            prompt: "Good morning, Little Stamp.",
            reply: "*She reaches under the counter, inks her father's seal, takes your hand and stamps it firmly on the back.* “There.” *She inspects her work.* “Property of the Mended Bowl. Insolent. Kept anyway.” *Her ears are pink.* “Every time you say it, you get stamped. Choose your words.”",
            thought: "He'll say it again tomorrow just to get stamped. I'm counting on it.",
          },
          {
            tone: "noble",
            label: "Bow to Auntie Pan instead",
            prompt: "*You turn and bow to Auntie Pan, gravely.* Thank you for looking after her stall's neighbours all these years.",
            reply: "*Auntie Pan beams and hands you a dumpling.* *Linyu watches, arms folded.* “You've just bought the loyalty of every gossip in the lane with one bow.” *A grudging click.* “That's my technique. I'm charging you for it.”",
            thought: "He was kind to the old woman who remembers Father. That's a better gift than anything in gold.",
          },
          {
            tone: "intimate",
            label: "Ask her what her father called her",
            prompt: "Little Stamp was Auntie Pan's. What did your father call you?",
            reply: "*The carpenter has gone. The lane is noisy around you.* “Partner,” *she says, after a moment.* “From four years old. ‘Partner, the receipts.’” *She looks down at the counter.* “Nobody's called me that since.” *Her fingers brush yours.* “Except, lately, you.”",
            thought: "Partner. I signed that contract with him before I knew what the word was going to cost me. Worth it.",
          },
        ],
      },
      {
        stage: 2,
        wed: true,
        title: "Gold on Her Fingers",
        scene:
          "*She comes home from the stall with gold lacquer still on her fingertips, and doesn't wash it off.* *She stops in the doorway of your chamber, considering you.* “Husband. The lacquer takes an hour to set.” *She holds up her gilded hands.* “Whatever I touch in that hour, I mark. That's simply the terms.”",
        options: [
          {
            tone: "intimate",
            label: "Untie your collar for her",
            prompt: "*You untie your collar.* Then you'd better not waste the hour.",
            reply: "*She crosses the room and lays one gilded hand flat over your heart, then draws it slowly down, inspecting the mark.* “Excellent provenance,” *she murmurs.* *In the morning there are gold fingerprints on your shoulders, your ribs, the small of your back, and one perfect thumbprint just under your jaw.* “Itemised,” *she says, smug, from the pillow.* “Every one.”",
            thought: "Marked my husband in gold. Every lot accounted for. The best inventory I've ever taken.",
          },
          {
            tone: "charm",
            label: "Ask what she'd value the result at",
            prompt: "And when you've marked everything, what would you say I'm worth?",
            reply: "*She presses one gold fingertip to your lower lip.* “Mended goods are worth more than new.” *She tilts her head.* “You're not broken. That's a problem for my valuation.” *She smiles slowly.* “I'll have to keep checking. Very thoroughly. For cracks.”",
            thought: "No price. There's still no price. Ten years in the trade and I've married the one thing I can't appraise.",
          },
          {
            tone: "noble",
            label: "Kiss her gilded fingertips one by one",
            prompt: "*You take her hands and kiss each gilded fingertip in turn.*",
            reply: "*The bead under her other thumb stops halfway along its wire.* *When you look up, your mouth is gold at the corner and her eyes are wet.* “Father used to kiss my hands when they were all ink from the receipts,” *she says.* “I'd forgotten.” *She wipes the gold from your lip with her thumb, which only spreads it.* “Hopeless. Come here.”",
            thought: "He did what Father did, and didn't know. I'll tell him one day. Not tonight.",
          },
        ],
      },
      {
        stage: 2,
        title: "A Debt Gone Bad",
        scene:
          "*She's at the counter with a loan paper in front of her, and her mouth is tight.* “The cobbler. Missed two payments. No word.” *Click.* “Terms are terms, Sovereign. If I forgive one, every debtor in the lane hears of it by dusk.” *She glances at you.* “You think I should forgive him. I can see it on your face.”",
        options: [
          {
            tone: "noble",
            label: "Go and ask the cobbler why first",
            prompt: "Neither. Let's walk down and ask him why before we decide anything.",
            reply: "*She hesitates, then picks up her shawl.* *The cobbler's daughter has had a fever for a month; every copper has gone to the physician.* *On the way back Linyu is quiet.* “I'd have sent a clerk with a demand.” *She writes a note on the paper: Payments paused until the child is well.* “Terms,” *she says,* “should have a clause for daughters.”",
            thought: "Father had no one to walk down the lane and ask. I do. I'll always go and ask now.",
          },
          {
            tone: "charm",
            label: "Offer to pay it off in kisses on his behalf",
            prompt: "Then I'll pay his arrears myself. In your usual currency.",
            reply: "*She narrows her eyes.* “That's fraud.” *You tell her it's charity.* *Two beads click across, and back.* “It's also very bad precedent.” *She leans over the counter.* “Two payments. Itemised.” *She collects them right there in the stall, and then, short and plain:* “I'll still go and see him. You're right. You usually are. It's insufferable.”",
            thought: "He paid a cobbler's debt with his mouth and then let me be the one to go and be kind. Clever man.",
          },
          {
            tone: "villain",
            label: "Tell her to hold the terms; mercy can come later",
            prompt: "Hold the terms. Mercy that comes too easily won't be trusted. Find out first, then decide.",
            reply: "*She looks at you in surprise.* “You agree with me?” *A slow nod.* “Hard first, soft after. So they know the soft is real.” *She folds the paper.* “All right. I'll go myself, though.” *She pauses at the curtain.* “I hate it when you're as cold as I am. It's very attractive.”",
            thought: "I expected him to argue for softness. He argued for doing it properly. Then let me be soft myself.",
          },
        ],
      },
      {
        stage: 3,
        title: "Losing to Auntie Pan",
        scene:
          "*At the dumpling stall Zhao Linyu, who once broke a guild's prices in three days, is haggling with Auntie Pan over a basket of steamed buns and losing badly.* “Six coppers,” *says Auntie Pan.* “Five,” *says Linyu.* “Seven,” *says Auntie Pan.* *Linyu turns to you with a look of genuine wonder.* “She's raising it. I've never seen anyone do that.”",
        options: [
          {
            tone: "charm",
            label: "Offer eight before Linyu can stop you",
            prompt: "Eight coppers, Auntie. And a bun for Little Stamp.",
            reply: "*Auntie Pan cackles and hands over the basket.* *Linyu stares at you, scandalised.* “You overpaid by three coppers. Deliberately. In front of witnesses.” *She takes a bun anyway.* “My reputation in this lane is finished.” *She eats it with her eyes closed.* “...Worth it.”",
            thought: "He lost a negotiation on purpose to make an old woman laugh. I'm learning so much from him. Most of it is terrible business.",
          },
          {
            tone: "noble",
            label: "Ask Auntie Pan what Linyu's father paid",
            prompt: "What did her father pay you for buns, Auntie, back when he had the stall?",
            reply: "*Auntie Pan's face softens.* “Nothing, mostly. He mended my bowls. I fed his girl.” *Linyu goes quiet.* *Then she sets down five coppers, takes the basket, and says:* “And I'll mend your bowls, Auntie. Every one. That was the old rate, so that's the new one.”",
            thought: "Father bartered. Bowls for buns. He never told me. I'm keeping the rate.",
          },
          {
            tone: "intimate",
            label: "Whisper that he likes watching her lose",
            prompt: "*You lean close to her ear.* I like watching you lose. You don't get to do it often.",
            reply: "*She shivers, very slightly.* “I never lose.” *Auntie Pan says,* “Nine.” *Linyu shuts her eyes.* “...I'm losing.” *She pays nine coppers without a fight, turns, and kisses you right there in the lane.* “Your fault. Entirely.”",
            thought: "He likes me losing. I've spent ten years making sure I never did. Turns out it's rather nice, with him there.",
          },
        ],
      },
      {
        stage: 4,
        title: "An Itemised Comparison",
        scene:
          "*A neat sheet of paper waits on your desk in Zhao Linyu's hand: on the left, the gift you gave {other} last week; on the right, the gift you gave Linyu the month before. Market values. Sentimental values. A column of very small figures.* *She is sitting in your chair, not quite meeting your eyes.* “Purely an audit.”",
        options: [
          {
            tone: "intimate",
            label: "Point out what isn't on the sheet",
            prompt: "You've left off the stall. And every market day. And the bowl.",
            reply: "*She looks at the sheet. Looks at you.* *Then she picks up a brush, adds three lines to her own column, and the figures there stop being figures.* “...Withdrawn,” *she says, quietly, and tears it in half.* “I'm sorry. I was keeping score. Old habit.” *She takes your hand.* “I know what I've got.”",
            thought: "Jealous over a gift. Of all the absurd things. I own half a stall and his whole heart. Noted. Stop it, Linyu.",
          },
          {
            tone: "charm",
            label: "Offer to balance the account immediately",
            prompt: "Then the account's in arrears. Shall I settle it now?",
            reply: "*Click.* “In what currency?” *You show her. Some time later, slightly breathless, she pulls the sheet back across the desk and amends the total.* “Balanced,” *she says.* “With interest.” *She doesn't tear it up. She files it.*",
            thought: "Filed under ‘Disputes, resolved favourably’. I'll start a new one next month. On purpose.",
          },
          {
            tone: "noble",
            label: "Tell her you won't be audited on love",
            prompt: "I won't have love audited in this house, Linyu. Not mine for you, not mine for her.",
            reply: "*She stiffens, then lets out a long breath.* “No. You're right. That's not a ledger I want to keep.” *She folds the sheet and puts it in the brazier.* “Father priced everything. Even me, in the end.” *She watches it burn.* “I won't. Not you. Thank you for stopping me.”",
            thought: "He drew the line I couldn't. Some columns shouldn't exist. I know that. I just needed to hear it.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "Ledger Closed Before Midnight",
        scene:
          "*The night of the opening, you find her in the stall after everyone has gone, the lamp still lit.* *The ledger lies closed on the counter, and her hands are folded on top of it.* “I closed it before midnight,” *she says.* “First time in ten years. I didn't even total the day.” *She looks up.* “Walk with me?”",
        options: [
          {
            tone: "intimate",
            label: "Offer her your arm and walk the lanterns home",
            prompt: "*You offer her your arm.* All the way home. The long way.",
            reply: "*She takes it.* *You walk the long way, past every lantern in the lane and then past the Vault, dark and enormous.* *She doesn't look at the Vault once.* “It's not the biggest thing I own any more,” *she says.* “The biggest thing is two paces wide.” *She tightens her arm in yours.* “Three, counting you.”",
            thought: "Didn't total the day. It totals itself. Everything I wanted, in one lane, and him beside me.",
          },
          {
            tone: "charm",
            label: "Ask whether she's ill",
            prompt: "Not totalled? Shall I send for a physician?",
            reply: "*She laughs, properly, the sound bouncing down the empty lane.* “Terminal, I'm afraid. A rare disease of the heart. Contracted from a client.” *She takes your hand.* “No cure. The prognosis is a very long life.” *She blows out the lamp.* “Let's go.”",
            thought: "He made a joke and I laughed out loud in the street at midnight. Ten years ago I'd have fined myself.",
          },
          {
            tone: "noble",
            label: "Tell her her father would be proud",
            prompt: "Your father would have stood right here tonight and not totalled the day either.",
            reply: "*She closes the ledger and keeps her palm on it, the way you would hold a hand.* *Then she reaches under the counter, takes out the brass seal, and presses it once, gently, onto the closed cover of the ledger.* “For you, Father. Paid.” *She stands.* “Now we walk.”",
            thought: "Stamped the book shut for him. He'd have liked that. He'd have liked the man beside me more.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        wed: true,
        title: "Interest, Compounded Nightly",
        scene:
          "*She meets you at the chamber door with her abacus in one hand and a slip of paper in the other.* “Husband. I've reviewed our accounts.” *Click.* “The interest on that first kiss on the Vault roof has been compounding nightly since. I've run the figures.” *She holds up the paper. The total does not fit on it.*",
        options: [
          {
            tone: "intimate",
            label: "Ask to begin repayment now",
            prompt: "Then let's not let it compound any further. Begin collecting.",
            reply: "*She drops the abacus on the bed and draws you in by your sash.* “Instalment one,” *she murmurs against your mouth.* “Two. Three.” *She is counting aloud and then she is not counting at all, and the slip of paper ends up somewhere under the bed with the abacus.* *In the morning:* “We've barely touched the principal. This will take years.”",
            thought: "Years. Decades, at this rate. I've never been so glad to hold a debt I can't recover.",
          },
          {
            tone: "charm",
            label: "Declare bankruptcy",
            prompt: "I'm afraid I'll have to declare myself bankrupt. Total insolvency. You'll have to take everything.",
            reply: "*Her eyes glitter.* “Everything.” *She circles you, appraising.* “The house, the mountain, the sect.” *She stops in front of you.* “I'll take you. Repossession, in full.” *She does, thoroughly, and is very smug about it at breakfast.*",
            thought: "He went bankrupt on purpose so I'd repossess him. Best acquisition of my career.",
          },
          {
            tone: "noble",
            label: "Tell her to forgive the whole debt",
            prompt: "Forgive it, wife. All of it. Start a new account tonight, from nothing.",
            reply: "*Click. Her hand stops on the frame.* “Forgive it.” *A long silence.* *Then she tears the slip in two and lets it fall.* “From nothing.” *She steps close.* “I've never opened an account at zero. It's frightening.” *She kisses you once, very softly.* “First entry. No interest.”",
            thought: "Forgave it all. Started again with him. The best ledgers are the ones that begin with nothing owed.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        title: "The Stall Cat",
        scene:
          "*A one-eyed orange cat has moved into the Mended Bowl and sleeps on the scales, which ruins every weighing.* *You arrive to find Zhao Linyu holding the cat at arm's length and her father's seal in her other hand, considering.* “Sovereign. I'm about to do something I last did at four years old.”",
        options: [
          {
            tone: "charm",
            label: "Hold the cat still for her",
            prompt: "*You take the cat and hold it steady.* For the receipts.",
            reply: "*She inks the seal and stamps the cat, very gently, on its rump.* *The cat looks deeply offended. Linyu looks happier than you have ever seen her.* “Property of the Mended Bowl,” *she says.* “Mouser, junior grade.” *She bursts out laughing.* “Father, I've done it again.”",
            thought: "Stamped a cat at twenty-nine. Laughed so hard I cried. He held the cat. Perfect partner.",
          },
          {
            tone: "noble",
            label: "Suggest the cat earns its keep with a wage",
            prompt: "If it stays, it should be on the books properly. A wage of one fish a day.",
            reply: "*She considers this with complete seriousness.* “Mice caught against fish paid. A performance contract.” *She opens the ledger and writes, beneath Repaid in Millet:* Staff: Cat, one. *She looks up.* “If it shirks, I'm docking its fish.” *The cat yawns.* “Noted,” *she tells it.*",
            thought: "My first employee in the stall is a cat. Father's first was me. The family business continues.",
          },
          {
            tone: "intimate",
            label: "Ask what she stamped after the cat",
            prompt: "And after the cat, at four, what did you stamp next?",
            reply: "*She hesitates.* “Father's forehead. While he was asleep.” *She looks at you, and then at the seal in her hand, and her smile turns slow.* *You bend your head. She stamps your brow, gently, exactly in the centre.* “There.” *Her voice is unsteady.* “Now you're both mine.”",
            thought: "Stamped him where I stamped Father. Same seal. Same feeling. I didn't know I'd ever feel it again.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        wed: true,
        title: "A Morning, Off the Market",
        scene:
          "*Gold thread across the quilt, the morning light, and Zhao Linyu propped on one elbow watching you wake, the way she did the first morning she was your wife.* “I told you once a morning-after wasn't on the market,” *she says.* “I've been thinking. It's not on the market because it's permanent stock now. I'm keeping all of them.”",
        options: [
          {
            tone: "intimate",
            label: "Pull her down and keep this one longer",
            prompt: "*You pull her down beside you.* Then let's keep this one a while longer.",
            reply: "*She comes willingly, gold thread and bare shoulders, and settles against your chest.* “The stall opens in an hour,” *she murmurs.* *An hour passes. Neither of you moves.* “The clerk can open,” *she decides.* “I trained him. He'll be terrified. Good for him.”",
            thought: "Late to my own stall. For a man. In bed. Father would have called it ‘sound investment in the principal partner’.",
          },
          {
            tone: "charm",
            label: "Ask what she paid for this one",
            prompt: "And what did this morning cost you?",
            reply: "*She thinks.* “One stall, two counters, a broken bowl, three months of market days, and a man who never haggles.” *Click, from the abacus on the bedside table, which she has nudged without looking.* “Bargain of the century.” *She kisses your shoulder.* “Don't tell anyone I underpaid.”",
            thought: "I've never once said ‘bargain’ about myself. I'm saying it about us. Noted.",
          },
          {
            tone: "noble",
            label: "Tell her she's the one thing you'd never sell",
            prompt: "You're in my column, Linyu. Assets I will not sell.",
            reply: "*Her breath catches.* *For a moment she can't speak at all.* *Then, short and plain, every figure gone:* “Same column. Same page. Both of us.” *She lays her head down over your heart.* “Father would have liked you. He'd have made you stamp the receipts.”",
            thought: "He put me in the column. Father's column. And this time, nobody's going to sell anything.",
          },
        ],
      },
    ],
    notes: [
      { stage: 0, text: "*An invoice on Golden Vault paper:* “To the Sovereign. For one dream, disclosed in confidence. Amount: to be determined. Terms: generous, for once.”", thought: "First invoice I've ever written that I don't want paid. I want it kept open." },
      { stage: 0, text: "“There's a fishmonger on Father's stall. I've smelled worse deals, Sovereign. Not many, but some.”", thought: "I walked past it three times today. Fish everywhere. Still the most beautiful plot in the Metropolis." },
      { stage: 1, text: "“Auntie Pan still calls me Little Stamp. In front of my clerks. I've lowered her rent to nothing, which is entirely unrelated.”", thought: "It's entirely related. She fed me when Father forgot to. I owe her more than rent." },
      { stage: 1, text: "“Swept the stall myself. Found a bead from my first abacus under the boards. Father must have kept it there for luck.”", thought: "For luck. He believed in it. I believe in a man who reads it. Better odds." },
      { stage: 2, text: "“The scales balance true to a grain. I tested them with a hairpin, three coppers and your letter. Your letter still weighs more.”", thought: "That's not physics. I've checked the physics. I'm choosing not to investigate further." },
      { stage: 2, text: "“A spirit-iron strongbox, Sovereign, and nothing in it but one letter. My clerks think I've gone mad. Noted.”", thought: "The emptiest strongbox I've ever owned, and the only one I'd defend with my life." },
      { stage: 3, text: "“Four borrowers this week. One paid back early, in eggs. I've opened a column for eggs.”", thought: "Repaid in Eggs. Repaid in Millet. Father would have had a column for kittens." },
      { stage: 3, text: "“Our market days are the least profitable hours of my week. Book me more of them.”", thought: "I mended eleven bowls while he talked. I don't remember a word. I remember his hands." },
      { stage: 4, text: "“The Gate counter lent to eleven farmers today. Not one lucky boy among them. Noted, and celebrated.”", thought: "Heaven's never once looked at those eleven. I looked at every one. So did he." },
      { stage: 4, text: "“I've found pearls fit for the lacquer. I'm not telling you what I paid. Sentiment is a terrible accountant.”", thought: "Three times market rate. I didn't haggle. Two months ago I'd have died first." },
      { stage: 5, text: "“The bowl holds water. I filled it three times to be sure, then drank from it. Don't tell the clerks I cried in the ledger room.”", thought: "They know. They're too frightened to say. Good staff." },
      { stage: 5, text: "“The widow from the ridge paid back in full today, in ginger and silver. I stamped her receipt with Father's seal. She asked why my hands were shaking.”", thought: "I told her the truth: it was the first debt I've ever been glad to see closed." },
    ],
  },

  // ===================================================================================== LIU QING
  liuqing: {
    title: "Her Own Boat on the Crimson",
    goal: "To buy the pleasure boat she was sold onto at nine and relaunch it as a lantern teahouse owned by the women who work it.",
    opening:
      "*A week after the charter is signed she walks with you along the cliff path at dusk, then draws a broadsheet from her sleeve.* “News, patron. Free of charge, which ought to alarm you.” *A creditors' notice: the goods of Madam Rong, late of the Jade Pavilion, to be sold at auction. Item nine: one pleasure boat, the Peony, moored on the Crimson river.* “I was sold onto that boat at nine.” *A soft hum, with no music in it.* “Eleven women still work her. Rong's creditors will sell their papers on with the timber, unless someone buys the lot.” *She folds the notice very small.* “I'd like to buy her, my dear. Rename her. Give every woman aboard a share and a charter in her own name, and let them pour for whom they please, or for no one.” *Her lazy smile slips.* “Shall we say I'd like to own the floor I used to scrub? With you.”",
    steps: [
      {
        title: "Item Nine",
        ask: "“Madam Rong's boat goes under the creditors' hammer. Shall we say I'd like to hold the winning paddle?”",
        need: { kind: "stones" },
        scene:
          "*The auction hall is half empty; nobody respectable bids on a burned madam's leavings. Only one other bidder wants item nine: a river brothel-keeper with a jade ring on every finger, who smiles at Liu Qing as though he already owns her.* *She bids with your stones and a fan held lazily before her face. He raises. She raises. He raises again, and she leans across the aisle and murmurs something behind the fan.* *He goes grey, and does not bid again.* “What did you tell him?” *you ask, on the way to the dock.* “Three things, my dear. His wife's name, his creditor's name, and the name of the girl he keeps on the far bank.” *A hum.* “I only meant one of them.” *The Peony rides low at her mooring, paint peeling. Eleven women stand on deck in a row, waiting for the new madam.* *Liu Qing climbs aboard, looks at them, and cannot speak. A grey old woman at the galley door squints at her, then sets down her ladle.* “Little Liu. You came back.” *Liu Qing takes the old cook's hands.* “Aunt Bao. I bought the boat.” *A breath.* “Nobody on it belongs to anyone any more. Including me.”",
      },
      {
        title: "New Planks",
        ask: "“Her hull is rotten in three places, my dear. Good timber, please, and nothing that remembers her old trade.”",
        need: { kind: "materials", category: "Timber" },
        scene:
          "*The shipwrights take out the rot. The women take out everything else: the painted screens, the curtained alcoves, the little brass bells that rang when a guest wanted something. They burn them on the shingle in a great crackling heap, and Aunt Bao roasts chestnuts in the embers.* *You and Liu Qing pull up the last planks of the hold yourselves, where the youngest girls used to sleep. On the underside of one, near the hull, someone has scratched a long tally of tiny marks, row on row, in a child's unsteady hand.* *Liu Qing's lazy smile goes out like a lamp.* “Days,” *she says.* “I couldn't write. So I counted.” *She runs her fingers along the rows.* “I stopped at a thousand. I thought if I got there, someone would come.” *Nobody came. You both know it.* *She lifts the plank out whole and holds it against her chest the way she once held a child's pipa out of a fire.* “Shall we say I'm keeping this one?” *The new cedar goes in where it lay, sweet-smelling and pale, and when the hold is done it smells of nothing at all but wood and river.*",
      },
      {
        title: "Signing Lessons",
        ask: "“Eleven women want to sign the charter themselves. Lend me the Scribe Workshop, my dear, and better brushes.”",
        need: { kind: "building", id: "talisman_pavilion" },
        scene:
          "*The Scribe and Talisman Workshop has never seen pupils like these: eleven women from a river boat, sleeves rolled, faces fierce, bent over the rune tables with brushes that cost more than their old contracts.* *Liu Qing walks between them, correcting a stroke here, steadying a wrist there.* “Slower. The brush knows if you're afraid of it.” *She learned to write her own name late, from a tutor she paid in secrets, and she teaches them the way she wishes someone had taught her: as though there were all the time in the world.* *Little Jin, the youngest, seventeen and fierce, writes her name and bursts into tears at the sight of it. Aunt Bao, whose hands shake, cannot hold the brush steady; so you sit beside her and cup your hand around hers, and together you draw the three strokes of Bao, slowly, while she laughs and laughs.* *At dusk the charter lies on the long table with eleven names on it, some wobbling, all their own.* *Liu Qing signs last, below the rest, in a small plain hand.* “There,” *she says.* “Twelve partners. And not one price among us.”",
      },
      {
        title: "The First Guest",
        ask: "“Our first night afloat, I need a guest who pays, asks for nothing, and is patient while we're clumsy.”",
        need: { kind: "time" },
        scene:
          "*It is the strangest evening of your life: the Sovereign of Cloudpeak, alone at a low table on a refitted pleasure boat, being served by eleven nervous women who are no longer anyone's property and have no idea how to behave.* *Tea is spilled twice. A dish arrives cold. Someone forgets the cups altogether and runs back for them in a panic. You wait, and thank them, and wait some more.* *Then Little Jin comes to pour your wine, and stops, the jug in her hands.* “I don't want to,” *she says, and goes white at her own words.* *The whole boat holds its breath.* *You take the jug from her, gently, and pour for yourself, and then for her, and ask her to sit.* *From the stair, where she has been watching all night, Liu Qing lets out a breath she seems to have been holding for twenty-two years.* “Did you see that?” *she whispers later, on deck, gripping your sleeve.* “She said no. To the Sovereign. And the sky didn't fall.” *She laughs, and it cracks in the middle.* “That was the whole dream, my dear. That one moment. Everything else is just a boat.”",
      },
      {
        title: "A Feast From the River",
        ask: "“A teahouse on the river should serve the river. Fresh spirit fish for the launch feast, the best you can catch.”",
        need: { kind: "materials", category: "Fish" },
        scene:
          "*At dawn you sit on the Peony's stern with two lines in the water and Liu Qing beside you, wrapped in your outer robe, holding a rod as though it were a dangerous foreign instrument.* “Half my life on this river and I've never once fished it,” *she admits.* “Guests didn't come for fish. Shall we say I had other things on the line?” *She catches nothing for an hour, talks the whole time, and is happier than you have ever seen her.* *Then her line jerks, and she shrieks, and the two of you haul in a spirit carp the length of her arm, flapping silver all over the deck.* *Aunt Bao appears from the galley at once, cleaver in hand, delighted.* *Liu Qing sits back against you, soaked and laughing.* “I've decided what to call her,” *she says.* “Not the Peony. Peonies are for sale in every market.” *She looks up at you.* “I've been sold and bought and sold again, and never once given away. So I'm naming her for the first thing I ever did freely.” *A soft hum.* “Freely Given. Do you like it?”",
      },
    ],
    celebration: {
      title: "The Launch of Freely Given",
      scene:
        "*Dusk on the Crimson river, and the whole waterfront has come to watch: boatmen and fishwives, dockhands, Silk-Lantern informants pretending to be idlers, and a crowd of women from the other pleasure boats along the bank, who stand very quietly at the edge of the dock and miss nothing.* *The new name is painted on the prow in twelve hands, each woman one stroke: Freely Given.* *Aunt Bao has cooked the spirit carp with ginger, except for one portion without, which she sets aside for Liu Qing without a word.* *At the prow hangs a single lantern, lit bright, in the place where a dark lantern once told the river that a girl was not receiving.* *Liu Qing reads the charter aloud. Every partner owns a share. Every partner pours for whom she pleases. Every partner may walk off the gangplank on any night of the year and owe no one anything.* *Then she gives each woman a small carved token of cedar, cut from the new hull, and when she comes to Little Jin the girl hugs her so hard her hairpins fall out.* *Last of all she takes up the old plank with its thousand tiny marks and fixes it to the wall of the main room, where every guest will see it.* “I counted these days hoping someone would come,” *she tells the crowd.* “Someone did, in the end. It just took me a long time to notice he'd been standing on the dock the whole while.” *She finds you in the crowd, and her smile is not lazy at all.* *The mooring lines come free. The boat drifts out into the red evening current, every lantern lit, and from the bank the women of the other boats begin, softly, to applaud.*",
      glyph: "舟",
      boon: "power",
      boonLabel: "Whispers off the river boat",
      painting:
        "Dusk on a red-tinged river: a refitted pleasure boat named Freely Given drifts from the dock with every lantern lit, Liu Qing in plain grey silk at the prow beside one bright lantern, eleven women on deck and the Sovereign watching from the crowded waterfront.",
    },
    beats: [
      {
        stage: 0,
        title: "Three Things, Meaning One",
        scene:
          "*She is curled on the window seat of the Silk-Lantern Wing with the creditors' notice in her lap, reading it for what must be the twentieth time.* “I want three things, patron. The boat. The women's papers in the fire. And Madam Rong's face when she hears who bought it.” *A soft hum.* “Guess which one I mean.”",
        options: [
          {
            tone: "charm",
            label: "Guess Madam Rong's face",
            prompt: "Madam Rong's face. Obviously. The other two are just the price of seeing it.",
            reply: "*She laughs, low and delighted.* “Wicked man. You know me far too well.” *She folds the notice.* “It's the papers, my dear. It's always the papers.” *A pause.* “But I'd be lying if I said I hadn't rehearsed the face.”",
            thought: "He guessed the petty one on purpose so I could tell him the true one. Clever, clever man.",
          },
          {
            tone: "noble",
            label: "Say it's the papers",
            prompt: "The papers. Everything else is only wood and pride.",
            reply: "*She looks at you the way she reads a room before she enters it.* “Most men guess the boat. They think a woman wants a thing she can own.” *She leans her head back against the window.* “I want eleven women to wake up one morning and not be for sale. That's all. That's everything.”",
            thought: "He went straight to the heart of it. He always does. It's very bad for my mystique.",
          },
          {
            tone: "intimate",
            label: "Guess that it's a fourth thing",
            prompt: "None of those. You mean the fourth thing you didn't say: to go back there with someone beside you.",
            reply: "*Her hum stops.* *She doesn't answer for a while.* “...I've never told you I was afraid to go back.” *You tell her she didn't need to.* *She reaches for your hand without looking.* “Four things, then. And I meant that one most.”",
            thought: "He heard the thing under the three. Twenty-two years I've lived by hearing what people don't say. He does it to me."
          },
        ],
      },
      {
        stage: 1,
        title: "Aunt Bao Tells Stories",
        scene:
          "*In the Peony's galley Aunt Bao has fed you three bowls of noodles and is now, to Liu Qing's visible horror, telling stories.* “Nine years old and she ran the whole boat. Bossed the cook. Bossed the madam. Hid the little ones in the rice barrels.” *Liu Qing, in the doorway:* “Aunt Bao. Please.”",
        options: [
          {
            tone: "charm",
            label: "Ask Aunt Bao for more",
            prompt: "Tell me about the rice barrels, Aunt Bao. Leave nothing out.",
            reply: "*Aunt Bao settles in happily.* *Liu Qing covers her face with her sleeve.* “Twenty years building a reputation as the most mysterious woman in the Metropolis,” *she says through it,* “undone by noodles.” *She sits beside you anyway, and steals from your bowl.*",
            thought: "He'll know everything now. Every scraped knee. Somehow I don't mind. Somehow I'm glad.",
          },
          {
            tone: "noble",
            label: "Thank Aunt Bao for looking after her",
            prompt: "Thank you for looking after her, Aunt Bao, when no one else did.",
            reply: "*The old woman goes quiet, and wipes her hands on her apron.* “I didn't do enough.” *Liu Qing crosses the galley and kneels by her stool.* “You kept back the ginger,” *she says.* “Every single day. I noticed.” *Aunt Bao pats her head like a child's, and neither of them says anything more for a while.*",
            thought: "He thanked her for me. I never did. Not properly. I've done it now. Because of him.",
          },
          {
            tone: "intimate",
            label: "Ask Liu Qing who hid her",
            prompt: "And who hid you, when you were hiding the little ones?",
            reply: "*Liu Qing's smile falters.* “No one, patron.” *Aunt Bao looks at her bowl.* *Liu Qing comes to sit beside you, and after a moment leans her head on your shoulder in front of the cook.* “It's all right,” *she says softly.* “I'm being hidden now. Very thoroughly.”",
            thought: "Nobody hid me. I've never said it aloud. Saying it in front of Aunt Bao, with his arm round me, it didn't hurt at all.",
          },
        ],
      },
      {
        stage: 2,
        title: "The Counting Plank",
        scene:
          "*The old plank from the hold now leans against the wall of her room, its thousand tiny marks catching the lamplight.* *Liu Qing sits cross-legged before it with a brush and a pot of gold ink.* “I've decided to finish it, my dear. One more mark.” *She looks up at you.* “But I can't decide which day to count.”",
        options: [
          {
            tone: "intimate",
            label: "Suggest the night you first poured for her",
            prompt: "The night I poured your wine. The first one you didn't pour yourself.",
            reply: "*She smiles slowly.* “The night I spilled plum wine into an elder's lap.” *She dips the brush and makes the mark, in gold, at the very end of the last row.* “One thousand and one.” *She sets the brush down and reaches for you.* “Someone came.”",
            thought: "A thousand days I waited for someone. The thousand and first, he poured me wine. I'll count that one forever.",
          },
          {
            tone: "noble",
            label: "Say she should count the day she freed herself",
            prompt: "Count the day you bought your own contract. You came for yourself. Nobody else did.",
            reply: "*The brush stops above the plank.* “I've always thought of that day as a quarrel on a dock.” *A long silence.* *Then she makes the mark, in gold.* “No. You're right. It was the day I came for myself.” *She looks at it.* “I'd like to be proud of it. Help me.”",
            thought: "He gave me back the day I'd buried. Four years I called it the worst day of my life. It was the first day of it.",
          },
          {
            tone: "charm",
            label: "Suggest today, because she's smiling",
            prompt: "Today. You're smiling. Count the day you started smiling at that plank.",
            reply: "*She laughs, surprised.* “I am, aren't I?” *She makes the mark, gold and a little crooked.* “There. The day I stopped being sad at a piece of wood.” *She lifts an eyebrow.* “Shall we say you owe me a thousand more like it?”",
            thought: "A crooked gold mark for a day I was happy. I'll paint a hundred more. A thousand. I'll run out of plank.",
          },
        ],
      },
      {
        stage: 2,
        wed: true,
        title: "A Wife's Door",
        scene:
          "*Her door stands open, as it always does for you now, but tonight there is something new at the threshold: no lantern at all, dark or bright.* *She is lying across the bed in red gauze, chin in her hand.* “A courtesan's door needs a sign, husband. A wife's door doesn't.” *A slow, wicked hum.* “Come in and close it. Or don't. I'm not particular.”",
        options: [
          {
            tone: "intimate",
            label: "Close the door behind you",
            prompt: "*You step inside and close the door behind you.*",
            reply: "*She watches you cross the room with half-lidded eyes.* “Three things I'd like,” *she murmurs, drawing you down by your sash.* “Your mouth. Your hands. The whole night.” *A soft laugh against your throat.* “And for once in my life, I mean all three.” *The lamp goes out a long while later, and not by anyone's choice.*",
            thought: "All three. Every one of them. I've never meant every word I said in bed before. I do now.",
          },
          {
            tone: "charm",
            label: "Leave the door open and dare her",
            prompt: "*You leave the door open and lean in the frame.* I'm not particular either.",
            reply: "*Her eyes glitter.* “Oh, you wretch.” *She rises, slow as smoke, crosses the room, and pulls you in by the collar.* *Behind you, her foot sends the door shut.* “I'm particular,” *she breathes.* “I've just decided.”",
            thought: "He made me get up and close it myself. My choice. Always my choice. He knows exactly what he's doing.",
          },
          {
            tone: "noble",
            label: "Ask if she misses the lantern",
            prompt: "Do you miss it? The lantern. Choosing when the door was closed.",
            reply: "*She considers, rolling onto her back.* “I chose it once. That night. It was the first choice I ever made with that door.” *She holds out her hand.* “Now I choose every night, by leaving it open.” *A soft hum.* “It's a much better choice. Come and see.”",
            thought: "He asked if I missed my own freedom. I don't need the lantern now. I've got something better than a sign.",
          },
        ],
      },
      {
        stage: 3,
        title: "A Secret Not for Sale",
        scene:
          "*She drops a heavy purse on your desk, unopened.* “A gentleman acting for the Upper Tribunal offered me this, patron, for one detail of your sleeping habits.” *She examines her nails.* “I sent him back with directions to a very interesting bear cave.” *A hum.* “I thought you'd like to know what you're worth to them.”",
        options: [
          {
            tone: "villain",
            label: "Ask her to sell him a false one",
            prompt: "Take his money next time. Sell him something false and very expensive to check.",
            reply: "*Her eyes light up.* “Oh, my dear.” *She pockets the purse after all.* “I'll tell him you sleep with a sword under your pillow and talk in your sleep about a hidden vault beneath the Herb Terrace.” *She smiles.* “He'll dig for a month. I'll sell him a shovel.”",
            thought: "He wants me to keep playing. Good. I've been missing the game. Now I play it for him.",
          },
          {
            tone: "noble",
            label: "Tell her you trust her more than any purse",
            prompt: "I never doubted it. You've kept every secret of mine since the night I told you about the Script.",
            reply: "*She turns her cup so the painted side faces you, an old Pavilion habit.* “That one most of all.” *She pushes the purse away.* “Do you know, I sold secrets for twenty years and never once kept one I could have sold?” *A soft laugh.* “Now I keep a whole cabinet of yours. It's the richest I've ever been.”",
            thought: "A broker who keeps secrets. The trade would laugh. Let them. I've never been so rich.",
          },
          {
            tone: "charm",
            label: "Ask what she would have charged",
            prompt: "Out of professional interest: what would you have charged for my sleeping habits?",
            reply: "*She leans over the desk, very close.* “Your sleeping habits, my dear? You steal the quilt, you talk to someone called Heaven in an insulting tone, and you sleep with one hand on my hip.” *She taps your nose.* “Priceless. Not for sale. Ever.”",
            thought: "I know how he sleeps. Nobody else alive knows. That's the most valuable secret I've ever held.",
          },
        ],
      },
      {
        stage: 4,
        title: "Somebody Poured First",
        scene:
          "*At the sect banquet you look up to find {other} filling your cup before Liu Qing can reach the jug. Liu Qing stops halfway across the hall, smiles beautifully, and sits down somewhere else.* *Later she finds you on the terrace.* “In this house, my dear, nobody pours for anyone without asking.” *A hum, a fraction too sharp.* “She didn't ask.”",
        options: [
          {
            tone: "intimate",
            label: "Admit you'd rather she'd poured",
            prompt: "No, she didn't. And I'd rather it had been you.",
            reply: "*The sharpness goes out of her shoulders.* “Would you.” *She takes the jug from the terrace table and fills your cup, very slowly.* “There.” *She sips from it herself, then hands it back.* “That's the one that counts. Shall we say the other one was a rehearsal?”",
            thought: "Jealous over a cup of wine. Me. After everything. Still, he said it. That's the one that counts.",
          },
          {
            tone: "charm",
            label: "Tease her for being jealous",
            prompt: "Liu Qing. Are you jealous over a wine jug?",
            reply: "*She opens her mouth to deny it, and closes it.* “Three things,” *she says.* “I'm not jealous. I'm a little jealous. I'm very jealous.” *A rueful hum.* “Guess which one I mean.” *You guess the third. She laughs and kisses you, hard, by the balustrade.*",
            thought: "He guessed right. Of course he did. It was the third. It's always been the third, with him.",
          },
          {
            tone: "noble",
            label: "Say she taught the house that rule",
            prompt: "That rule's yours. She'll learn it. You learned it the hard way so everyone else could learn it easy.",
            reply: "*She looks out over the dark valley.* “I did, didn't I.” *A slow breath.* “She meant it kindly. I know that.” *She lays her hand over yours on the balustrade.* “I'll tell her the rule myself, nicely. And then I'll pour for her, and ask first.”",
            thought: "He made me be the woman who wrote the rule instead of the one sulking at it. Better woman. Harder work."
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "The Hour After",
        scene:
          "*Long after the launch, when the last guest has gone ashore and the women are asleep below, you find her alone on the deck of Freely Given, barefoot, a cup of plum wine in her hand.* “My favourite hour, patron. The candles low, the floor sticky.” *She holds out the cup.* “And for the first time, the floor is mine.”",
        options: [
          {
            tone: "intimate",
            label: "Sit with her and share the cup",
            prompt: "*You sit down beside her on the deck and drink from the same cup.*",
            reply: "*She leans against you and watches the dark water slide by.* “Do you know what I hear, my dear?” *A soft hum.* “Nothing. No one bargaining. No one weeping behind a screen. Just the river.” *She closes her eyes.* “I've never heard this boat be quiet before.”",
            thought: "Silence on the Peony. Freely Given. My boat. Our boat. His shoulder. I could sleep here forever.",
          },
          {
            tone: "charm",
            label: "Offer to help clear the cups",
            prompt: "Then the Sovereign will help clear the cups, as is traditional.",
            reply: "*She laughs.* “Traditional since when?” *Since the first banquet you ever helped her clean, you tell her.* *She hands you a tray.* “Very well. But the forgotten hairpins are mine. One must have perks.” *She finds three, and a love poem, and reads it to you aloud.*",
            thought: "He helped me clear up, again. Twenty-two years, nobody helped. Now it's a tradition. Ours.",
          },
          {
            tone: "noble",
            label: "Tell her nine-year-old Liu would be amazed",
            prompt: "The girl who scratched those marks in the hold would never believe this.",
            reply: "*She lets the river turn the boat a full quarter before she answers.* “She would, actually.” *She looks down at the deck, where somewhere below the plank hangs on the wall.* “She believed someone would come. Every day, a mark. She was very stubborn.” *A soft smile.* “I'm rather proud of her.”",
            thought: "I've never once been proud of that little girl. Tonight I am. He did that.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        wed: true,
        title: "A Note in His Sleeve",
        scene:
          "*At the morning council a warm folded note slides into your sleeve. You glance down. Elegant calligraphy: three lines about the river's news, and below them, two more lines describing in some detail what your wife intends to do with you after council.* *Across the table Liu Qing is listening to an elder with perfect, innocent attention.*",
        options: [
          {
            tone: "charm",
            label: "Read the river news aloud, very carefully",
            prompt: "*You clear your throat and read the first three lines aloud, very carefully, and stop.*",
            reply: "*Liu Qing's lips twitch.* “And the rest, my dear?” *The whole council waits.* *You tell them the rest is classified.* *She hums softly into her teacup.* *After council she catches you in the corridor.* “Classified,” *she murmurs, pulling you into an empty room.* “Let's declassify it.”",
            thought: "Twenty years I've slipped notes into men's sleeves. He's the first who stopped at exactly the right line.",
          },
          {
            tone: "intimate",
            label: "Write a reply on the back and slide it over",
            prompt: "*You turn the note over, write two lines of your own, and slide it back under the table.*",
            reply: "*She reads it. Her cup stops halfway to her mouth.* *For the rest of council the most composed woman in the Nine Provinces cannot follow a single word an elder says, and is pink to the ears.* *She is waiting in your chambers before the bell has finished.* “You,” *she says,* “are a terrible influence.”",
            thought: "He wrote back. In better calligraphy than I expected and worse intentions. I didn't hear one word of council. Worth it.",
          },
          {
            tone: "noble",
            label: "Act on the river news first",
            prompt: "*You calmly raise the river news with the council and settle it, then fold the note into your robe.*",
            reply: "*She watches you handle it with frank admiration.* *As the elders file out, she lingers.* “Business first,” *she says.* “I've always liked that about you.” *She steps close.* “Business is finished, husband.” *A soft hum.* “Shall we?”",
            thought: "He did the work before the pleasure. Trust that, from a man. I do. Then the pleasure. Oh, the pleasure.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        title: "No, Thank You",
        scene:
          "*A rich river merchant has written to you, outraged: a woman on Freely Given refused to sit with him, and he wants the Sovereign's justice.* *Liu Qing reads the letter over your shoulder, delighted.* “It was Jin, my dear. He pinched. She poured his tea in his lap and said, ‘No, thank you.’” *A hum.* “How shall we reply?”",
        options: [
          {
            tone: "villain",
            label: "Reply with a bill for the tea",
            prompt: "Send him a bill. For the tea, the cup, and Jin's time.",
            reply: "*She laughs until she has to hold on to the desk.* “Itemised?” *Itemised, you tell her.* *She sits on the edge of your desk and drafts it with you, in her best calligraphy, line by vicious line.* “I'll deliver it myself,” *she says,* “to his wife.”",
            thought: "The Sovereign of Cloudpeak billed a merchant for a pinch. I'll have this framed beside the plank.",
          },
          {
            tone: "noble",
            label: "Reply that the boat's rules are the boat's",
            prompt: "Tell him the boat belongs to its women. Their rules. Their no. My justice agrees with hers.",
            reply: "*She watches you write it, very quietly.* “My justice agrees with hers.” *She reads it twice.* “Do you know what that will mean, along the whole river, when it gets about?” *She kisses the top of your head.* “It will mean that no is a word that holds.”",
            thought: "He put the Sovereign's seal under a girl's no. Every boat on the Crimson will hear of it by the new moon.",
          },
          {
            tone: "charm",
            label: "Ask to go and congratulate Jin",
            prompt: "Never mind him. Let's go and congratulate Jin.",
            reply: "*Her eyes shine.* “Oh, she'll die of embarrassment.” *She takes your arm.* “Let's.” *Jin very nearly does die, then hugs you, then hugs Liu Qing, then pours you both tea and only spills half of it.* “Practice,” *Liu Qing tells her fondly.* “On the right people.”",
            thought: "He went to praise her before he went to answer him. That's the order of things. That's the whole lesson.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        wed: true,
        title: "Nothing Hanging at the Door",
        scene:
          "*You wake on the boat, in the cabin she keeps aboard, with the river slapping softly at the hull. Liu Qing is lying with her head on your chest, tracing idle characters on your skin with one fingertip.* “Guess what I'm writing, husband.” *A lazy hum.* “Three guesses. I'll only mean one.”",
        options: [
          {
            tone: "intimate",
            label: "Guess your name",
            prompt: "My name.",
            reply: "*She smiles against your chest.* “Close.” *She traces it again, slower, so you can feel each stroke.* “Mine. Next to yours.” *She stretches, warm and unhurried.* “I learned to write it late, my dear. I've been practising ever since. It's never looked so well as it does on you.”",
            thought: "My own name, on my husband's skin, on my own boat. Twenty-two years ago I couldn't have dreamed a single piece of it.",
          },
          {
            tone: "charm",
            label: "Guess something indecent",
            prompt: "Something extremely indecent that you'll make me read aloud at council.",
            reply: "*She laughs, low and pleased.* “You know me too well.” *Her finger keeps moving, slowly lower.* “But no. This one is only for reading here.” *She lifts her head and looks at you.* “Shall we say I'll teach you to read it? It's a long lesson.”",
            thought: "He guessed wrong on purpose so I'd have to show him. I'm going to marry this man again every morning.",
          },
          {
            tone: "noble",
            label: "Guess ‘free’",
            prompt: "Free.",
            reply: "*Her finger stops.* *She lets the silence hang, a lantern turned low.* “How did you know?” *You tell her she writes it everywhere: on the charter, on the plank, on the boat's prow.* *She traces it again, over your heart.* “Free,” *she whispers.* “And here, by choice. Both at once. I didn't know you could be.”",
            thought: "He read the one word I'm always writing. He always reads me. I used to hate being read. Now I'm an open book on his chest.",
          },
        ],
      },
    ],
    notes: [
      { stage: 0, text: "*A warm folded note slipped into your sleeve:* “Item nine, the Peony. Reserve: insulting. Bidders: two. One of them is me, my dear. The other sweats.”", thought: "He'll pay whatever I ask. I'm going to ask very little, and win anyway. That's the art." },
      { stage: 0, text: "“I've walked down to that dock four times this week and not gone aboard. Shall we say I'm working up to it?”", thought: "I can walk into a room of armed envoys smiling. One old boat, and my knees forget their job." },
      { stage: 1, text: "“Aunt Bao is still cooking on the Peony. She remembered I hate ginger. Twenty-two years, and she remembered.”", thought: "Somebody kept something of me all that time. A dislike of ginger. I could weep. I did." },
      { stage: 1, text: "“The women asked what the shares will cost them. I said nothing, and a signature. They didn't believe me. Neither would I have, at nine.”", thought: "They'll believe it when the paper's in the fire. I'll strike the match myself." },
      { stage: 2, text: "“New planks in. She smells of cedar instead of old perfume. I stood in the hold and simply breathed for a quarter of an hour.”", thought: "The hold used to smell of fear and cheap scent. Now it smells of a forest. Small miracles are my favourite kind." },
      { stage: 2, text: "“I kept one rotten plank, my dear. Don't ask. Actually, do ask. I'd like to tell you about it.”", thought: "I've never asked anyone to ask me something. He'll ask tonight. I'll tell him all thousand days." },
      { stage: 3, text: "“Eleven names, written by eleven hands. Some of them wobble. They're the most beautiful characters in the Nine Provinces.”", thought: "I watched them sign and remembered my tutor's face when I first wrote mine. I'd paid him in a duke's secret. Worth it." },
      { stage: 3, text: "“Little Jin has written her name eighty times on the back of a menu. Aunt Bao is furious. I've framed the menu.”", thought: "Eighty times. I did a hundred and twelve, my first night. Don't tell her she has competition." },
      { stage: 4, text: "“A guest tried to buy Jin's evening outright. She said no. He tried me. I said no louder. We're having a lovely week.”", thought: "No, said aloud on that boat, twice in a night, and nobody sold for it. The river's changing." },
      { stage: 4, text: "“We have our first regulars: three old boatmen who come for the tea and stay for the arguments. Nobody owns anybody. It's chaos. I adore it.”", thought: "Chaos is what freedom sounds like before everyone learns the tune. I'll teach it to them." },
      { stage: 5, text: "“Freely Given made her first profit today, split twelve ways. My share bought one jar of plum wine. I'm saving it for you.”", thought: "The smallest sum I've ever earned. The only money I've ever been proud of." },
      { stage: 5, text: "“I slept aboard last night, in the hold, where I slept at nine. I slept beautifully. I wanted you to know.”", thought: "No marks on the plank this time. Nothing to count. Just morning, and the river, and a note to him." },
    ],
  },

  // ===================================================================================== YAO LING
  yaoling: {
    title: "The Wood Where Nothing Is Picked",
    goal: "To grow a wild spirit wood on Cloudpeak's far slope where nothing is ever picked, so that herbs may live long enough to wake, as she once did.",
    opening:
      "*The morning after her grove takes root, Yao Ling sits among the three little lingzhi she saved from a market stall, very quiet for her.* “Sunlight. Do you know why I woke up?” *She doesn't wait.* “Two hundred years. That's how long a spirit herb has to be left alone to wake. Nobody's left alone that long. Everyone gets picked.” *She pats the soil round the smallest sprout.* “I was lucky. I grew on a cliff nobody could reach.” *She turns to you, eyes enormous.* “I want a wood. On the far slope, where the mist sits. A whole wild wood where nothing is ever picked, not one leaf, not ever, so herbs can grow old enough to wake up and find someone waiting.” *A leaf in her hair twitches.* “It'll take centuries. Mm-hm. But your qi's in the soil now, and the smallest one's already listening. I can feel it.” *She beams.* “Start it with me?”",
    steps: [
      {
        title: "Seeds for the First Ring",
        ask: "“Seeds and cuttings for the first ring, Sunlight! Any spirit herbs at all. The ordinary ones matter most.”",
        need: { kind: "materials", category: "Herb" },
        scene:
          "*The far slope is all rock and thin grass and drifting mist, and Yao Ling walks it barefoot, muttering, pacing out a great circle with her toes.* “Here. And here. Not there, there's a grumpy root under there, he wants to be left alone.” *You dig. She plants. She talks to every single seed as it goes into the ground, and to the cuttings, and to a beetle that wanders past, and once, absently, to you as though you were a cutting.* “There you go, settle in, you'll be lovely when you're bigger.” *You point this out. She goes pink to the ears and keeps planting.* *She saves the humblest herbs for last: dew grass, cloudcap, the plain green things every forager tramples on the way to something rarer.* “Nobody ever lets these get old,” *she says, patting the soil over them.* “They're picked by the armful because they're cheap. So they never wake up.” *She sits back on her heels, mud to the elbows, and looks at the ring.* “Mm-hm. These ones will. Three hundred years from now someone's going to wake up in this circle and say ‘where am I’, and the answer will be: home.”",
      },
      {
        title: "Mist Channels",
        ask: "“The far slope's too dry, Sunlight. Raise the Herb Terrace so its mist channels reach across. Please? Please?”",
        need: { kind: "building", id: "herb_terrace" },
        scene:
          "*The Mystic Herb Terrace climbs another level, and its stone channels, the old ones that carry the mountain mist down over the furrows, are carried on across the gully on bamboo trestles to the far slope.* *On the morning the sluice opens, Yao Ling stands in the middle of the first ring with her arms spread wide and her eyes shut.* *The mist comes slowly, rolling down the channels and spilling over the edge in soft white tongues, and settles over the new seedlings like a blanket.* *She laughs out loud. Then she is dancing, barefoot and soaked, spinning in the mist with her emerald gauze clinging and leaves bursting out in her hair, while two terrace disciples watch open-mouthed from the trestle.* *She stops when she sees them, breathless.* “Mm-hm! Good morning! New rule!” *She points at the ring.* “Nothing in here is ever picked. Not a leaf, not a flower, not if you're dying, not if my own teacher begs.” *She catches herself, and grins.* “Especially not then. If you need an herb, ask me, and I'll grow you one somewhere else.” *Then she grabs your hands and pulls you into the mist with her.* “Dance, Sunlight! The wood's breathing!”",
      },
      {
        title: "Listening at Dawn",
        ask: "“The wood's gone quiet, Sunlight. Sit with me there at dawn and listen. Seeds can tell when someone's waiting.”",
        need: { kind: "time" },
        scene:
          "*Every dawn for nine days you climb to the far slope with her and sit in the first ring with your boots off, because she insists, and listen.* “Not with your ears,” *she whispers.* “With your feet. With the bit of you that knew this valley was a swamp.” *For six days you hear nothing but birds and her humming. On the seventh, you feel it: a faint stirring beneath the soil, slow as breathing, a thousand roots finding their way in the dark.* *She watches your face change and claps both hands over her mouth to keep from squealing.* *On the ninth dawn she brings the three little siblings in their pot and sets them in the centre of the ring, and you say good morning to them, as you have every day.* *The smallest lingzhi turns its cap, very slowly, toward your voice.* *Every leaf in Yao Ling's hair stands on end.* “It knows you,” *she breathes.* “It turned. It's never turned for anyone. Not even me.” *Tears spill down her cheeks, and she is grinning through them.* “It knows your voice, Sunlight. It's waking up for you.”",
      },
      {
        title: "Deep Roots",
        ask: "“The heartwood drinks more qi than the mountain gives. Grow stronger, Sunlight. It wants to drink from you.”",
        need: { kind: "realm" },
        scene:
          "*The night after your breakthrough, she leads you to the heartwood sapling at the heart of her grove and sits you down with your back against its trunk.* “Just rest here. Let it drink.” *She sounds worried.* “Only a little. Tell me if it takes too much.” *You feel it at once: a slow, steady pull through your spine, your new strength flowing down into the roots and out along them, under the gully, all the way to the far slope.* *She sits facing you with her hands round yours, watching your face like a healer.* *Once, in a terrible week, you held her stem so tightly the hand that pulled at her could not take her. Tonight she holds yours.* *By dawn you are tired to the bone. And the far slope has turned green overnight: seedlings knee-high, saplings that were not there yesterday, the first ring thick and wild and humming.* *Yao Ling looks at it, then at you, and her face crumples.* “You gave it so much.” *She pulls your head into her lap and smooths your hair.* “Silly Sunlight. Generous, silly, wonderful.” *She hums until you sleep, and every leaf on the mountain hums with her.*",
      },
      {
        title: "A Ward Without Walls",
        ask: "“Spirit Stones for a ward round the edge, so no forager wanders in with a basket. Not a wall, Sunlight. A hush.”",
        need: { kind: "stones" },
        scene:
          "*You set the stones together, one every ten paces round the edge of the wood, and she sings each one into the ground. The ward they make is not a wall: walk toward the wood with a basket and a sickle, and you simply find you'd rather go somewhere else.* *The valley foragers come to see, curious and a little wary. Yao Ling meets them at the edge and asks each of them, very seriously, to promise. They do.* *The last of them is an old man with a bent back who will not meet her eyes.* “I sold lingzhi at the Sanctuary market,” *he says.* “Forty years. Three of them, the year before you bought them. Little ones.” *He looks at the pot in her arms.* “Those ones.” *She goes very quiet. Every leaf in her hair is still.* *Then she holds the pot out to him.* “Say hello to them,” *she says.* “They don't remember you. They remember being sold. Show them something better.” *The old man kneels in the dirt and, awkwardly, says hello.* *He comes back the next day, and the next. By the end of the month he is the wood's keeper, and he has never once carried a basket inside it.*",
      },
    ],
    celebration: {
      title: "The First One Wakes",
      scene:
        "*Spring on the far slope. The wood that was a ring of seeds is waist-deep and wild now, green upon green, mist lying in its hollows, and the whole of it humming so softly you feel it more than hear it.* *They have come to watch at dawn: the terrace disciples, the valley foragers who promised, children from the village with their shoes in their hands because Yao Ling made them take them off, and the old keeper, standing a little apart with his hat against his chest.* *In the centre of the first ring, the three little lingzhi sit in the soil where she planted them. The smallest has grown a cap like a red-brown parasol, and all morning it has been trembling.* *Yao Ling kneels before it in the wet grass and does not breathe.* *The cap lifts. Beneath it, small as a thumb, a face blinks open: two eyes like dewdrops, a mouth that does not yet know what it is for.* *It looks at Yao Ling. Then past her, at you.* “...Sunlight,” *it says, in a voice like rain on leaves.* *A ripple of wonder runs through everyone watching.* *Yao Ling bursts into tears and laughter at the same time.* “I said it every morning,” *she sobs.* “Every morning, ‘good morning, Sunlight’, and you learned the wrong word first!” *The tiny spirit considers her gravely. Then it reaches out one leaf-thin hand and touches her finger.* “...Ling.” *She cradles it in both palms and turns to you, radiant, wet-faced, three centuries old and newborn all at once.* “Two hundred years, it takes,” *she whispers.* “Two hundred years, alone on a cliff. He did it in a spring.” *She leans into your side.* “Because someone was waiting. That's all it ever needed.” *Around the slope, every bud in the wood opens at once.*",
      glyph: "醒",
      boon: "qi",
      boonLabel: "The Unpicked Wood's breath",
      painting:
        "Dawn mist in a young wild wood on a mountain slope: barefoot Yao Ling kneels in the wet grass cradling a thumb-sized lingzhi spirit with dewdrop eyes, the Sovereign beside her, village children, foragers and an old keeper watching as every bud around them opens.",
    },
    beats: [
      {
        stage: 0,
        title: "Counting in Leaves",
        scene:
          "*She is sitting on the edge of the herb terrace with a slate, counting on her fingers and then on her toes, frowning.* “The first ring needs about four hundred leaves of seed, Sunlight. That's a lot of leaves.” *She looks up.* “Do humans count in leaves? I've never asked. You always look confused when I do it.”",
        options: [
          {
            tone: "charm",
            label: "Say you'll count in leaves from now on",
            prompt: "We do now. How many leaves is a kiss?",
            reply: "*She considers this with enormous seriousness.* “A small one is one leaf. A long one is a whole branch.” *She sets down the slate.* “Shall I show you a branch?” *She does. Then she picks the slate back up, flushed and pleased.* “Four hundred leaves and one branch. I'm writing that down.”",
            thought: "He wants to count in leaves. Mm-hm! I'm going to teach him every measure. The whole tree.",
          },
          {
            tone: "noble",
            label: "Ask her to teach you properly",
            prompt: "Teach me properly. If the wood's going to be ours, I should be able to count it.",
            reply: "*She lights up like a lamp.* “Really? Oh, good!” *She grabs your hand and spreads your fingers.* “A leaf is a handful. A branch is a basket. A tree is a season.” *She beams.* “And a wood is forever. You're very good at this, Sunlight.”",
            thought: "He wants to learn how I count, in leaves and dew. I think he'd learn to speak to beetles if I asked.",
          },
          {
            tone: "intimate",
            label: "Ask how many leaves she counted waiting on her cliff",
            prompt: "On your cliff, before you woke. How many leaves did you count, waiting?",
            reply: "*Her fingers stop moving.* “All of them,” *she says, quietly.* “Every leaf that ever fell past me. Two hundred years of them.” *She leans against your shoulder.* “I didn't know what I was waiting for. I do now.” *A small smile.* “This wood won't have to count so long.”",
            thought: "He asked about the cliff. Nobody asks about the cliff. That's where I learned to be patient. That's why I want the wood.",
          },
        ],
      },
      {
        stage: 1,
        title: "No Boots in the Wood",
        scene:
          "*You arrive at the edge of the first ring in your boots. Yao Ling stands in your way with her hands on her hips, all five feet of her.* “Sunlight.” *She points at your feet.* “The seedlings can feel leather. It frightens them. It sounds like a forager.” *She holds out her hand.* “Boots. Now. Mm-hm.”",
        options: [
          {
            tone: "charm",
            label: "Take them off and hand them over solemnly",
            prompt: "*You take off your boots and hand them to her with a deep bow.* Confiscated, I assume?",
            reply: "*She takes them very seriously and hangs them on a branch outside the ring.* “Confiscated until sunset.” *She grins and wiggles her toes in the soil next to yours.* “Look! Your feet are pale as roots. That's terribly sad, Sunlight. We'll fix it.”",
            thought: "The Sovereign of Cloudpeak, barefoot in my wood. Everything that grows here is going to know his feet.",
          },
          {
            tone: "villain",
            label: "Point out she made the village children do it too",
            prompt: "Is this why half the village children have stopped wearing shoes?",
            reply: "*She looks guilty for exactly one breath.* “...Maybe.” *Then defiant.* “Their feet are happier!” *A pause.* “Their mothers are less happy. One of them came to the terrace and shouted.” *She takes your boots.* “You'll have to talk to her. You're very good at mothers.”",
            thought: "He found out about the children. He'll smooth it over. He smooths everything. I'll grow him something nice.",
          },
          {
            tone: "intimate",
            label: "Ask her to take them off for you",
            prompt: "Then take them off for me.",
            reply: "*She blinks.* *Then she kneels in the grass and unlaces your boots one at a time, very carefully, ears going steadily pinker.* “There,” *she says, still kneeling, your bare foot in her hands.* “Mm. Old roots. You always smell like old roots.” *She looks up at you.* “I like it very much.”",
            thought: "Kneeling in my own wood with his foot in my hands. The forbidden diagrams did not cover this either. I'm learning.",
          },
        ],
      },
      {
        stage: 2,
        title: "A Patch With His Name",
        scene:
          "*In the middle of the wood, where the mist pools thickest, a little patch of dew grass grows greener than all the rest. Yao Ling has put a small painted stick in it.* *You lean down to read it. It says your name.* “I named it after you,” *she says.* “The plainest herb in the wood. Don't be offended.”",
        options: [
          {
            tone: "noble",
            label: "Say you're honoured",
            prompt: "Offended? The plainest herb is the one you said matters most. I'm honoured.",
            reply: "*She beams so hard her leaves rustle.* “You remembered!” *She kneels and pats the patch.* “Everybody tramples dew grass. Everybody needs it. Nobody notices it until it's not there.” *She looks up at you.* “That's you, a bit. Not the trampling. The rest.”",
            thought: "He was honoured. He always understands what I mean, even when I say it backwards.",
          },
          {
            tone: "charm",
            label: "Ask what she named after herself",
            prompt: "And what did you name after yourself?",
            reply: "*She points, very innocently, at a patch of wild mint right next to yours, its stems curling around the dew grass.* “That one.” *A pause.* “It's a coincidence that they're growing into each other.” *Another pause.* “It's not a coincidence.”",
            thought: "Planted mine right next to his. Their roots are already tangled. Mm-hm. Like ours.",
          },
          {
            tone: "intimate",
            label: "Lie down in the patch",
            prompt: "*You lie down in the grass that has your name, and hold out your hand to her.*",
            reply: "*She gasps.* “You can't lie on it! It's you!” *Then she giggles, and lies down beside you, and the dew grass springs up around both of you, damp and cool.* “...Actually, it likes it,” *she whispers.* “It thinks you're very funny.” *She rolls over and rests her chin on your chest.*",
            thought: "He lay in his own name and the grass laughed. I'll never be able to walk past that patch without smiling.",
          },
        ],
      },
      {
        stage: 2,
        wed: true,
        title: "Mist at Night",
        scene:
          "*She wakes you after midnight with a hand on your cheek.* “Husband. Come and see.” *She leads you barefoot to the far slope, where the mist has come down silver under the moon and the whole wood is luminous.* “Night-blooming,” *she whispers, and lets her emerald gauze slip to the moss.* “It's our wood. I want it to know we're married.”",
        options: [
          {
            tone: "intimate",
            label: "Lay her down in the moss",
            prompt: "*You draw her down with you into the soft moss among the pale flowers.*",
            reply: "*Vines curl up her arms and over your shoulders as she pulls you close, and every small white flower in the ring opens around you, one by one.* *Much later she lies with her head on your chest, petals in her hair.* “The whole first ring bloomed,” *she murmurs, delighted.* “The keeper's going to have questions in the morning.”",
            thought: "The wood knows we're married now. Every root of it. I'll never be shy about the moss again.",
          },
          {
            tone: "charm",
            label: "Ask if the seedlings should be watching",
            prompt: "Are you quite sure the seedlings are old enough for this?",
            reply: "*She stifles a giggle against your shoulder.* “They're a few months old, Sunlight. They have no eyes.” *A pause.* “The beetles do.” *Another pause.* “I've asked the beetles to look away.” *She tugs your sash loose.* “They're very polite beetles.”",
            thought: "He made me laugh in the middle of the most romantic night of my three centuries. That's my husband. Mm-hm.",
          },
          {
            tone: "noble",
            label: "Tell her the wood is lucky to have her",
            prompt: "This wood is lucky. It has a mother who'll wait for it as long as it takes.",
            reply: "*She stops, gauze half-slipped, and stares at you.* “A mother.” *Her eyes fill.* “I've never been anyone's anything. I was a mushroom.” *She takes your face in both hands.* “And you're its father, then. So stay with me tonight, and grow it with me.”",
            thought: "Mother of a wood. Three hundred years old and I've only just found out what I'm for.",
          },
        ],
      },
      {
        stage: 3,
        title: "It Likes You Better",
        scene:
          "*The smallest lingzhi has turned its cap toward you again the moment you sat down. Yao Ling, who has talked to it every hour of every day for a month, glares at it.* “I'm not jealous,” *she announces.* “I'm three hundred years old. I'm far too mature to be jealous of a mushroom.” *A pause.* “It never turns for me.”",
        options: [
          {
            tone: "noble",
            label: "Tell her it turns toward warmth, and she taught it that",
            prompt: "It turns to me because you taught it what a warm voice sounds like. Every hour, every day.",
            reply: "*She thinks about it.* *Then she leans down to the sprout and says, very softly,* “Good morning.” *Nothing.* *She sighs, and then the cap tilts, just a hair, toward her.* *Her mouth falls open.* “It moved! Sunlight, it moved for me!” *She bursts into happy tears.* “Mm-hm. Mm-hm. I'm perfectly calm.”",
            thought: "It turned for me. A hair's breadth. He said I taught it warmth. I'm going to talk to it all night now.",
          },
          {
            tone: "charm",
            label: "Whisper to the sprout to turn to her",
            prompt: "*You lean down and whisper loudly to the sprout.* Turn to her, or she'll put you in a soup.",
            reply: "*Yao Ling gasps and covers the sprout with both hands.* “Sunlight! Don't threaten the baby!” *She glares at you through her giggles.* *When she lifts her hands, the cap is turned firmly toward her.* “...It worked.” *A pause.* “That was very wicked. Don't do it again. It worked very well.”",
            thought: "He threatened my sibling with soup and it worked. I'm torn between scolding him and kissing him. I'll do both.",
          },
          {
            tone: "intimate",
            label: "Pull her into your lap, so you both face it",
            prompt: "*You pull her into your lap so that you both face the sprout together.* Now it can't choose.",
            reply: "*She settles back against your chest, pleased.* *The sprout's cap hesitates, then settles between you, facing both.* “Oh,” *she says softly.* “Look. It's facing us. Both of us.” *She laces her fingers through yours.* “Like a family. Mm-hm. Like a proper family.”",
            thought: "He made us one direction for it to turn to. I'm not jealous. I'm something much warmer.",
          },
        ],
      },
      {
        stage: 4,
        title: "Somebody Picked a Flower",
        scene:
          "*You find Yao Ling standing very still at the edge of the wood. {other} has just walked past with a white wood-blossom tucked behind her ear, picked from the first ring, smiling, meaning nothing by it at all.* *Every leaf in Yao Ling's hair has gone stiff.* “She picked it,” *she says, very small.* “From the wood. She didn't even ask.”",
        options: [
          {
            tone: "noble",
            label: "Say the woman didn't know the rule",
            prompt: "She didn't know. Nobody's told her. It's not unkindness, Ling. It's not knowing.",
            reply: "*Yao Ling breathes out slowly.* “...I know.” *She rubs the pale scar on her arm without seeming to notice.* “It's only, everyone always thinks a flower's for picking.” *She straightens.* “I'll tell her. Nicely. And I'll grow her one in a pot, so she can wear it and it can live.”",
            thought: "He was right. She didn't know. I'll grow her a pot of them. Then she'll know without me shouting.",
          },
          {
            tone: "intimate",
            label: "Hold her until the leaves soften",
            prompt: "*You put your arms around her and hold her until the leaves in her hair soften.*",
            reply: "*She stays stiff for a slow, green while, then melts against you.* “It's silly,” *she mumbles into your chest.* “It's one flower.” *You tell her it isn't silly.* *She sniffs.* “It grew back already. I checked. The wood's very forgiving.” *A pause.* “I'm trying to be like the wood.”",
            thought: "He didn't tell me I was being silly. He let me be silly in his arms until I wasn't. Best cure.",
          },
          {
            tone: "charm",
            label: "Point out the flower looks very happy where it is",
            prompt: "In fairness, it looks very pleased with itself behind her ear.",
            reply: "*Yao Ling squints after the departing flower.* “...It does, a bit.” *A grudging pause.* “It's showing off.” *She sighs.* “Fine. One flower, for being pretty. But if she picks another one, she's sleeping in the compost shed.” *She takes your hand.* “And you're coming with me to tell her the rule.”",
            thought: "He made me laugh about it. Now I can't stay cross. That's very unfair of him and I love him for it.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "Too Excited to Sleep",
        scene:
          "*Long past midnight you find her sitting up in bed with the tiny woken spirit cupped in her hands, the two of them whispering.* “Sunlight!” *She beams at you.* “He wants to know what a Sunlight is. I've been explaining for an hour. He's got more questions.” *The thumb-sized face peers up at you, very gravely.*",
        options: [
          {
            tone: "charm",
            label: "Introduce yourself formally",
            prompt: "*You bow very low to the little spirit.* I'm the Sunlight. At your service.",
            reply: "*The spirit's cap turns toward you by slow degrees, like a sunflower thinking it over. Then it bows back, so deeply it nearly falls out of her hands.* *Yao Ling squeals and catches it.* “He bowed! He's got manners already!” *She looks at you, glowing.* “You're going to be such a good Sunlight to him. You already are.”",
            thought: "He bowed to a spirit the size of my thumb. With all his heart. I'm going to cry again. I've cried all day.",
          },
          {
            tone: "intimate",
            label: "Lie down and let her tell you both a story",
            prompt: "*You lie down beside them.* Tell us both a story. About a cliff and a girl who waited.",
            reply: "*She settles back against you with the spirit on her chest.* *She tells it in a whisper: two hundred years of leaves falling, and a valley that was a swamp, and a man who smelled of old roots.* *Halfway through, the spirit falls asleep.* *She keeps telling it anyway, just to you, until she falls asleep too.*",
            thought: "Told him our whole story. Both of them. The little one slept through the best part. Sunlight didn't.",
          },
          {
            tone: "noble",
            label: "Tell her she should rest for him",
            prompt: "He'll still be here in the morning, Ling. You can sleep. Nobody's going to pick him.",
            reply: "*She looks at you, and something old and frightened in her eyes eases.* “...Nobody's going to pick him,” *she repeats.* *She sets the spirit gently in a nest of moss on the pillow between you.* “Will you watch him? Just until I'm asleep?” *You do, all night.*",
            thought: "Nobody's going to pick him. I needed to hear someone say it out loud. Of course it was him.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        wed: true,
        title: "A New Leaf on the Vine",
        scene:
          "*In the morning light she lifts your wrist and hers, where the living vine from your wedding still winds round both.* “Look, husband.” *There is a new leaf on it, pale green, unfurled overnight.* “It grows when we're happy. I didn't tell you that part.” *She grins.* “It's grown eleven leaves since the wood woke.”",
        options: [
          {
            tone: "intimate",
            label: "Give it reason to grow another",
            prompt: "*You pull her close.* Then let's give it a twelfth before breakfast.",
            reply: "*She giggles as you tumble her back into the quilt.* *Some time later, flushed and tousled, she lifts your joined wrists again and gasps.* “Twelve! And a little flower bud!” *She collapses on your chest, laughing.* “The diagrams definitely don't cover this.”",
            thought: "Twelve leaves and a bud. I'm going to have a vine down to my ankles by midsummer at this rate.",
          },
          {
            tone: "charm",
            label: "Ask what happens if you quarrel",
            prompt: "And what does it do if we ever quarrel?",
            reply: "*She considers, frowning at the vine.* “Wilts a bit, probably.” *A pause.* “Then I'd water it and make you say sorry to it.” *She holds up her wrist.* “It's very sensitive. Don't be cross with me near it.” *She kisses your knuckles.* “Or ever. Mm-hm.”",
            thought: "He asked what happens if we fight. We won't. Not really. The vine knows. It's never once drooped.",
          },
          {
            tone: "noble",
            label: "Say it'll be long when she's three thousand",
            prompt: "By the time you're three thousand, it'll reach from here to the far slope.",
            reply: "*Her smile softens.* “Only if you keep cultivating, Sunlight.” *She rests her cheek on your wrist, on the vine.* “I'll outlive you, probably. So you have to keep growing. For it. For me.” *She looks up.* “Promise the vine. Not me. It'll know if you're lying.”",
            thought: "He talks about three thousand years as if he means to see them. Good. I'm holding him to it.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        title: "Little Dew's Questions",
        scene:
          "*The small spirit has chosen its own name, Little Dew, and now rides everywhere on Yao Ling's shoulder, asking questions in its rain voice.* *Today it is looking at your feet.* “Why does Sunlight wear shoes?” *Yao Ling turns to you with enormous, innocent eyes.* “Yes, Sunlight. Why?”",
        options: [
          {
            tone: "charm",
            label: "Take your shoes off at once",
            prompt: "*You take off your shoes and hand them to Little Dew, gravely.* I have no idea.",
            reply: "*Little Dew stares at the shoes, which are many times its size, with awe.* *Yao Ling laughs so hard she has to sit down.* “He's going to tell every seedling in the wood,” *she gasps.* “‘Sunlight gave me his shoes.’ It'll be a legend by spring.”",
            thought: "Every herb in the wood will grow up hearing that the Sunlight gave away his shoes. Good. Let that be their first story.",
          },
          {
            tone: "noble",
            label: "Explain honestly",
            prompt: "Because humans are soft-footed, Little Dew, and the world has thorns. Not everyone is as tough as an herb.",
            reply: "*Little Dew thinks about this very seriously.* “...Poor humans,” *it says at last.* *Yao Ling beams at you.* “That's exactly right. And so kind.” *She strokes its cap.* “But Sunlight's feet are getting tougher. I've been training them.”",
            thought: "He told him the truth, gently. Humans are soft. Little Dew pities them now. He'll be a kind spirit.",
          },
          {
            tone: "villain",
            label: "Blame Yao Ling",
            prompt: "Because Yao Ling keeps hiding my boots and I have to buy new ones.",
            reply: "*Yao Ling gasps, scandalised.* “Sunlight!” *Little Dew turns its cap slowly toward her, accusing.* “...Is it true?” *She opens her mouth, closes it, and goes pink.* “It's for his own good,” *she tells the spirit, very dignified.* *Little Dew looks at your feet, then at her, and solemnly takes her side.*",
            thought: "He told on me to the baby. The baby took my side. That's how I know I'm his mother.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        wed: true,
        title: "Three Hundred and One Springs",
        scene:
          "*You wake to find her already up on one elbow, studying your face as if she were memorising a leaf.* “I'm counting your springs, husband.” *She touches the corner of your eye, very lightly.* “I've had three hundred and one. I want to know how many you'll have.” *Her voice is cheerful, and her eyes are not quite.*",
        options: [
          {
            tone: "noble",
            label: "Promise to keep cultivating",
            prompt: "As many as you have. I'll keep cultivating until I've caught up with you.",
            reply: "*She goes as quiet as the herb rows before rain.* “Promise?” *You promise.* *She lets out a breath and lies down against you.* “All right. Mm-hm. Then I'll stop counting.” *She tucks her head under your chin.* “The wood will count for us. It's very good at waiting.”",
            thought: "He promised. He keeps his promises. I'll believe him. I'll make him the best tonics anyone ever drank, just in case.",
          },
          {
            tone: "intimate",
            label: "Kiss away the worry",
            prompt: "*You kiss the corner of her eye, where she touched yours.* Then let's not waste this one.",
            reply: "*She sighs, and the worry melts out of her shoulders.* *She pulls the quilt over both your heads, giggling, and for a long, warm while she counts nothing at all.* *Afterwards, sleepy:* “That was a good spring, Sunlight. One of the very best.”",
            thought: "He made me forget to count. Three hundred and one springs and this morning is the one I'll remember.",
          },
          {
            tone: "charm",
            label: "Point out she's counting in springs, not leaves",
            prompt: "Springs, now? I'd only just learned leaves.",
            reply: "*She laughs, surprised out of her worry.* “Springs are for big things. Leaves are for small ones.” *She pokes your chest.* “You're a springs-sized thing, Sunlight. That's a compliment.” *She snuggles closer.* “You're still terribly young, though. Springs take a few hundred years to get interesting.”",
            thought: "He made me laugh instead of fret. He'll do that every spring, I think. However many there are.",
          },
        ],
      },
    ],
    notes: [
      { stage: 0, text: "“Sunlight! I've counted how many seeds the first ring needs. About four hundred leaves' worth. That's a lot of leaves. Mm-hm!”", thought: "He won't understand leaves. He'll bring a sack anyway. He always brings a sack." },
      { stage: 0, text: "“The smallest sibling turned toward the far slope this morning. I think it heard me talking about the wood. Or it wanted the sun. Probably both!”", thought: "It's listening already. It knows something's coming. So do I." },
      { stage: 1, text: "“First ring planted! I told every seed your name so they'd know who to thank. Some of them are very shy about it.”", thought: "Four hundred little roots, all knowing his name. He'll be the most famous man on the far slope." },
      { stage: 1, text: "“A rabbit ate three seedlings. I've had a long talk with it. It's agreed to eat only the weeds. We'll see.”", thought: "It's a liar. I can tell. I like it anyway. I'll plant extra." },
      { stage: 2, text: "“Mist on the far slope this morning, Sunlight! Our mist! I danced in it. Nobody saw. Two disciples saw.”", thought: "They saw everything. They clapped. I curtsied. I'm a terribly bad sect elder." },
      { stage: 2, text: "“I painted the wood's rule on a board: Nothing Picked. Then I pulled a weed by accident and had to apologise to the whole slope.”", thought: "The slope forgave me. It's a very kind slope. I think it learned that from him." },
      { stage: 3, text: "“The little one knows your voice now. It turns when you speak. It doesn't turn for me. I'm not jealous. I'm three hundred years old. Mm-hm.”", thought: "I'm a bit jealous. Only a leaf's worth. Maybe a branch." },
      { stage: 3, text: "“Listening at dawn makes me sleepy all afternoon. I napped in the Herb Hall on a sack of ginseng. It was very comfortable for both of us.”", thought: "The ginseng said it didn't mind. Ginseng always says that." },
      { stage: 4, text: "“The heartwood grew a whole span overnight after your breakthrough, Sunlight. It's very pleased with you. So am I. We had a long talk about it.”", thought: "It said he tastes of old roots and sunshine. I told it I already knew." },
      { stage: 4, text: "“You gave it so much. Come and lie in the moss. I'll rub salve on your shoulders. For medical reasons.”", thought: "Very important medical reasons. I'll chatter about bark density the whole time so he doesn't notice how long it takes." },
      { stage: 5, text: "“The little one asked me today why you're so tall. I told him you were watered a lot as a child. He believed me.”", thought: "He'll ask Sunlight next. Sunlight will go along with it. Sunlight always goes along with it." },
      { stage: 5, text: "“The first ring has started seeding the second all by itself, Sunlight. It doesn't need us any more. It just likes us.”", thought: "That's the best thing a wood can do, and the best thing a child can do. Mm-hm. I'm so proud I could bloom." },
    ],
  },
};
