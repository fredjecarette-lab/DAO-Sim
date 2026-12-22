// More reaction notes per companion: a failed breakthrough, coming home after days away and a
// guardian beaten (written with Gemini, Nov 2026). Chosen in game/livingTogether.ts (queueReactions).

import type { StoryGate } from "../../game/storyGate";

export type ReactionVariantEvent = "breakthroughFailed" | "welcomeBack" | "guardianWon";

export interface ReactionNote extends StoryGate {
  event: ReactionVariantEvent;
  /** 1–3 sentences. *Actions in asterisks*, speech in “curly quotes”. */
  text: string;
  /** Private thought, one sentence, no quotes or asterisks. */
  thought: string;
}

export const REACTION_NOTES: Record<string, ReactionNote[]> = {

  linyue: [
    {
      event: "breakthroughFailed",
      text: "*A cool damp cloth settles gently across your brow as Lin Yue kneels beside the low couch, her voice quiet and firm.* “Your meridians recoiled hard, Senior Brother... sorry, don’t move. Please. Not until this salve cools the bruising.”",
      thought: "My hands used to shake when he bled, yet tonight I just want the fever down.",
    },
    {
      event: "breakthroughFailed",
      text: "*Lin Yue brings a stoneware pot of mild pear-and-lotus decoction and sits quietly on the wooden stool nearby.* “Even good springs run muddy after a landslide, Senior Brother. Rest tonight... we’ll mend the channels before sunrise. I’ll be right here.”",
      thought: "He hates letting anyone see him hurt, so I will stay quiet until his breathing evens out.",
    },
    {
      event: "welcomeBack",
      text: "*Freshly pressed lotus blooms line the windowsill beside a neat stack of herb reports.* “You were away long enough for the terrace mint to bolt, Senior Brother... I watered your desk fern anyway. So you’d come back to something green.”",
      thought: "The courtyard felt twice as empty while he was gone, though I would never dare say so aloud.",
    },
    {
      event: "welcomeBack",
      text: "*Lin Yue pauses on the garden bridge with a basket of drying roots, her relieved smile brightening before she can tuck it away.* “Oh! You’re home! Sorry, I... the whole clinic’s been asking when our quietest patient would come back for his pulse check.”",
      thought: "Only when he walks through that gate do my shoulders finally drop.",
    },
    {
      event: "guardianWon",
      text: "*A clean linen roll and two small glass phials sit ready on the veranda table beside her neatly tucked stool.* “The outer disciples say the beast shook half the valley before you brought it down... sit. Sit first, Senior Brother, and let me wash the ash off your knuckles.”",
      thought: "He wins impossible duels and forgets his own sleeves are torn every single time.",
    },
    {
      event: "guardianWon",
      text: "*Lin Yue exhales slowly when she spots you stepping unbowed through the archway, pressing both palms to her chest.* “You stood against a guardian and walked back straight.” *A breath.* “I’m proud of you, {name}. My pulse hasn’t settled since they told me, but I’m proud.”",
      thought: "Once I thought great beasts belonged only to dark tales, yet he faces them so Cloudpeak can sleep.",
    },
  ],

  waner: [
    {
      event: "breakthroughFailed",
      text: "*Silk whispers across the threshold as Ye Wan'er pours warm plum wine with none of her usual stage flourish.* “Tch. An ugly stumble, {name}. Sit back and let your favourite villainess glare at the ceiling until your qi behaves itself again.”",
      thought: "Seeing him pale irritates me more than any righteous sermon ever could.",
    },
    {
      event: "breakthroughFailed",
      text: "*Her closed crimson fan rests lightly against the edge of your sleeve, her voice dropping to a velvety hush.* “Heaven enjoys tripping men right before the best scene, my saint. Catch your breath; we will make the next act hurt them twice as much.”",
      thought: "I refuse to let a single cracked meridian cut this play short.",
    },
    {
      event: "welcomeBack",
      text: "*Ye Wan'er swings one slippered heel lazily from the balcony rail above the courtyard.* “Disappearing for days without warning your audience~? How terribly rude, my saint. The whole mountain grew dreadfully dull without you.”",
      thought: "Every time he vanishes I tell myself I am merely bored, and every time I am lying.",
    },
    {
      event: "welcomeBack",
      text: "*Spiced plum scent trails through your study as she lifts the lid off a freshly warmed wine jar.* “Welcome home, {name}. Three rival elders tried to look important while you were gone; come sit and let me imitate their awful speeches.”",
      thought: "At last the stage has its lead back, and my pulse can stop pretending not to care.",
    },
    {
      event: "guardianWon",
      text: "*Crimson silk flashes along the stone balustrade as she tilts her head with glittering approval.* “Bringing down a territory guardian in single combat~? Oh, my saint, half the righteous sects are going to choke on their porridge when that news reaches town.”",
      thought: "There is nothing on this mountain half as intoxicating as watching him win effortlessly.",
    },
    {
      event: "guardianWon",
      text: "*Ye Wan'er trails two cool fingertips down the dust along your shoulder and purrs softly.* “Blood on the hem, not a hair out of place, and a legend dead in the ridge. Take your bow inside my chambers tonight; the critic demands an encore.”",
      thought: "Let the whole province whisper his name in fear while he pours wine for me after dark.",
    },
  ],

  qingxue: [
    {
      event: "breakthroughFailed",
      text: "*Su Qingxue sets a cool porcelain bowl of snow-melted water beside your mat, her posture straight yet unusually gentle.* “A recoil does not erase your foundation, Sect Master {surname}. Breathe slow until the frost settles your channels.”",
      thought: "Seeing his composure shaken troubles me far more than I care to admit.",
    },
    {
      event: "breakthroughFailed",
      text: "*She stands sentry outside the sliding lattice with one hand resting calmly on her sword hilt.* “Point one: no one will disturb your recovery tonight. Point two: rise only when your qi is whole again.”",
      thought: "Even the sharpest steel bends once before it holds a true edge.",
    },
    {
      event: "welcomeBack",
      text: "*Snow-petal jasmine tea steams beside a neatly folded stack of arena reports on your stone desk.* “You were absent for several days. The morning drills remained orderly, though the outer courtyard was noticeably quieter.”",
      thought: "I checked the southern road twice a day solely for security reasons, obviously.",
    },
    {
      event: "welcomeBack",
      text: "*Su Qingxue pauses mid-form as your boots touch the paving stones, sheathing her blade with a crisp click.* “Welcome back, Sect Master {surname}. Should your sword-hand have grown rusty on the road, I am free at dawn.”",
      thought: "My stance sharpened the instant I heard his voice at the arch.",
    },
    {
      event: "guardianWon",
      text: "*Frost sparkles faintly along her scabbard as she inclines her head in unmistakable martial respect.* “I inspected the trophy horn they brought up from the ridge. Only a clean sword-heart ends a guardian without shattering the valley floor.”",
      thought: "Azure Peak's elders would call that duel impossible, yet I knew he would walk back whole.",
    },
    {
      event: "guardianWon",
      text: "*She offers you a folded linen handkerchief to wipe the soot from your jaw, eyes steady and clear.* “That beast held its hunting ground for decades. Watching you outgrow every fearsome rumour on this mountain never stops being remarkable.”",
      thought: "If I leave before he replies, perhaps he will not notice how proud I look.",
    },
  ],

  shenlian: [
    {
      event: "breakthroughFailed",
      text: "*Warm furnace smoke clings to Shen Lian's sleeves as she uncorks a cool jade salve beside your collarbone.* “Honestly, little Sovereign, pushing a crossing without telling your apothecary first? Hold still while I soothe those stubborn channels.”",
      thought: "His pulse jumped like a startled sparrow, and I will not rest until it beats smooth again.",
    },
    {
      event: "breakthroughFailed",
      text: "*She lays a steaming herbal compress across your palms with a sharp, protective frown.* “Every grand cauldron cracks a batch before the masterwork pours clean. Rest tonight, child. No arguing with the doctor.”",
      thought: "Teasing him vanishes the moment real blood appears on his sleeve.",
    },
    {
      event: "welcomeBack",
      text: "*Shen Lian leans against the pharmacy doorframe twirling a dried jade lotus stem between two fingers.* “Gone for days without a single note, little Sovereign? My furnace nearly went cold waiting for its favourite test subject.”",
      thought: "I brewed three extra pots of sobering tonic purely because the hall felt too quiet without him.",
    },
    {
      event: "welcomeBack",
      text: "*A warm hand slides beneath your collar to check the beat at your throat before you even drop your travel pack.* “Pulse steady, travel dust thick, manners still missing. Welcome home. Come sit by my fire tonight.”",
      thought: "He always walks back looking unruffled, yet my fingers finally stopped itching the second I touched his wrist.",
    },
    {
      event: "guardianWon",
      text: "*Shen Lian whistles softly over a tray of freshly sealed spirit cores from the hunting ground.* “Slaying a guardian and bringing back its marrow unspoiled? My cauldron is practically purring, little Sovereign. So is its keeper.”",
      thought: "Half the alchemists in Bamboo Sanctuary would weep over specimens like these, and he won them in one afternoon.",
    },
    {
      event: "guardianWon",
      text: "*She pours two cups of heated amber tonic and taps one playfully against your chest.* “A mighty beast felled, your robes barely torn, and the whole sect bragging at supper. Come let your apothecary inspect the victor thoroughly.”",
      thought: "Strength and poise in equal measure; no wonder this mountain bows to him.",
    },
  ],

  ruoxi: [
    {
      event: "breakthroughFailed",
      text: "*Bai Ruoxi drops a dry cloth onto your knee and folds her arms with a fierce scowl.* “Bad crossing. Happens to anyone who climbs for real. Sleep it off; we hit the sand again once your breath stops rattling.”",
      thought: "Soft pity insults a warrior, so I will guard the door and let him mend on his own terms.",
    },
    {
      event: "breakthroughFailed",
      text: "*The ring of her glaive butt striking the outer threshold echoes once as she takes up post outside.* “Nobody comes in till dawn. Heal clean, {name}. I refuse to spar a bruised man.”",
      thought: "Even a setback cannot dent his spine, which is why I respect him.",
    },
    {
      event: "welcomeBack",
      text: "*She tilts her chin from the weapon rack, wiping whetstone grit off her thumb.* “Gone long enough that the sand pit smoothed flat. Grab a stave; you owe me three missed mornings.”",
      thought: "Training alone felt pointless after the second sunrise, though I will never say so.",
    },
    {
      event: "welcomeBack",
      text: "*Bai Ruoxi intercepts you by the barracks arch, tossing a fresh leather wrist-wrap straight into your hand.* “About time. Half the sect slackened their stance while you were away. Good to have real weight back on the peak.”",
      thought: "The mountain straightens up the second his shadow crosses the gate.",
    },
    {
      event: "guardianWon",
      text: "*A rare, fierce grin breaks across her face as she eyes the claw-score along your bracer.* “Guardian. Head-on. One fight.” *A rare grin.* “Good. Next bout, neither of us holds back.”",
      thought: "One clean duel against a monster, and he still walks back hungry for stronger ground.",
    },
    {
      event: "guardianWon",
      text: "*Bai Ruoxi slams her fist once against her breastplate in blunt warrior's tribute.* “Heard the roar stop from the ridge. One breath, then nothing. Clean kill. Next hunt, I take the left flank.”",
      thought: "That was strength without a shred of theatrics, the only kind worth following.",
    },
  ],

  qingcheng: [
    {
      event: "breakthroughFailed",
      text: "*Gu Qingcheng closes the shutters against the evening draught and pours plain warm water instead of wine.* “A bad quarter does not bankrupt a sovereign, my lord. Sit quiet tonight; I will keep the busybodies outside the arch.”",
      thought: "Let the court whisper if they dare; anyone betting against his recovery is a fool.",
    },
    {
      event: "breakthroughFailed",
      text: "*She rests a cool, ringed hand briefly over your shoulder, her courtly cadence softened into steady resolve.* “Even the finest jade cracks if pressed in a cold furnace. Take the night, Sect Master. The ledgers can wait until morning.”",
      thought: "For once I have no interest in balancing columns, only in seeing colour return to his face.",
    },
    {
      event: "welcomeBack",
      text: "*A crisp red-silk folio awaits beside a chilled goblet of amber wine as she enters unhurriedly.* “Days without a single dispatch, my lord. Three rival pavilions assumed you were in deep seclusion and froze their bids. Marvellous timing, welcome back.”",
      thought: "Even his absences make our enemies nervous, though I still prefer him within arm's reach.",
    },
    {
      event: "welcomeBack",
      text: "*Gu Qingcheng pauses beneath the lantern arch, eyes gleaming behind her raised glass.* “Cloudpeak feels half-furnished when its master vanishes for days. Sit down; you owe your spymaster a full accounting over dinner.”",
      thought: "I pretended to review shipping manifests for three evenings just to pass the hours until he returned.",
    },
    {
      event: "guardianWon",
      text: "*She taps a fresh wax seal onto a merchant bulletin with velvet satisfaction.* “A hunting-ground guardian felled by our Sect Master's own hand. By noon tomorrow, Cloudpeak's credit across Jade Harbour will be practically priceless.”",
      thought: "Power that backs every signature on my ledgers, and looks magnificent doing it.",
    },
    {
      event: "guardianWon",
      text: "*Gu Qingcheng traces the faint scorch along your cuff, smiling coolly beneath lowered lashes.* “Reckless heroism usually ruins good silk, my lord, yet somehow you turned a monster hunt into a diplomatic coup. Come let me pour the victory vintage.”",
      thought: "Every time he returns victorious, my old doubts about choosing him look more absurd.",
    },
  ],

  sutang: [
    {
      event: "breakthroughFailed",
      text: "*Su Tang tiptoes in carrying a warm folded quilt and sets it quietly beside your feet without a single chirp.* “No gossip tonight, Sect Master. Just honeyed barley water and quiet until your chest stops aching.”",
      thought: "Seeing him hurt stops every joke dead in my throat.",
    },
    {
      event: "breakthroughFailed",
      text: "*She hushes two loud outer disciples in the hall before slipping a steaming bowl of lotus porridge under your lamp.* “Everyone stumbles on steep stairs, even great masters. Eat half a bowl and sleep; I will shoo the crows off the roof.”",
      thought: "If anyone laughs about this anywhere in Qingyun market, I am raising their tea prices tenfold.",
    },
    {
      event: "welcomeBack",
      text: "*Osmanthus cakes still warm from the kitchen arrive in a ribbon-tied basket as Su Tang beams from ear to ear.* “Between you and me, Sect Master, the mountain went horribly boring while you were away! Nobody even started a decent scandal!”",
      thought: "I saved the crispiest cakes from three batches waiting for his boots to hit the stairs.",
    },
    {
      event: "welcomeBack",
      text: "*Su Tang leans over your empty cup pouring fragrant tea with bright, relieved eyes.* “Welcome home! You didn't hear it from me, yet even the kitchen auntie kept setting an extra bowl out every sunset just in case.”",
      thought: "The whole courtyard breathes easier the second he sits back down at this table.",
    },
    {
      event: "guardianWon",
      text: "*She skids up to the veranda waving a crumpled betting slip with triumphant glee.* “You beat the guardian! Do you know how many cups of tea I just won off the gate watch?! Sit down. The finest pot in the pantry is yours!”",
      thought: "I bet my entire monthly ribbon allowance on him and never doubted the outcome for a second.",
    },
    {
      event: "guardianWon",
      text: "*Su Tang grabs a damp towel to dab soot off your cheek before catching herself and blushing pink.* “Oh, sorry, Sect Master! The whole border market is already calling you the beast-slayer, and I refuse to let you meet envoys with ash on your nose!”",
      thought: "Let every teahouse sing his name; I get to pour his cup right after the fight.",
    },
  ],

  luchen: [
    {
      event: "breakthroughFailed",
      text: "*Lu Chen stands quiet beside the courtyard pine with his sword held low, his usual loud cheer replaced by steady grit.* “Master always said a mountain path throws back even the stoutest climber once or twice, Big Brother {surname}. Rest your ribs; I'll run the evening watch.”",
      thought: "Big Brother never lets a fall bend him, and I will keep the yard spotless till he stands again.",
    },
    {
      event: "breakthroughFailed",
      text: "*He leaves a flask of clear spring water and a fresh linen wrap neatly by your step, speaking softly through the screen.* “No shame in a recoiled crossing, Big Brother. Call when you want a training partner to shake the stiffness out.”",
      thought: "Watching him pick himself up calmly teaches me more than a hundred sword manuals.",
    },
    {
      event: "welcomeBack",
      text: "*Two crisp practice salutes ring out across the flagstones as Lu Chen beams beneath the morning sun.* “Welcome home, Big Brother! I kept the arena swept, drilled the juniors twice daily, and only broke one wooden dummy!”",
      thought: "Cloudpeak always feels twice as bright the minute Big Brother walks back up the ridge.",
    },
    {
      event: "welcomeBack",
      text: "*Lu Chen trots alongside you carrying your travel satchel before you can protest.* “Gone for days and not a scratch on your boots! Master always said a true wanderer brings fresh wind back to the hall. Tell me everything over supper!”",
      thought: "Every time he leaves I worry, and every time he returns I remember why I swore my oath.",
    },
    {
      event: "guardianWon",
      text: "*He stares at the scorched crest of your scabbard with wide, shining eyes and clasps both fists tight.* “A hunting-ground guardian laid low in a single duel! Big Brother, the outer disciples are already practising your footwork in the mud!”",
      thought: "Someday I will be strong enough to guard his back against beasts twice that fierce.",
    },
    {
      event: "guardianWon",
      text: "*Lu Chen sets two stoneware cups of spring wine on the wall rail, grinning proudly.* “I saw the smoke clear over the ridge and knew straight away who won! Drink with me tonight, Big Brother; that victory deserves a proper toast!”",
      thought: "Real sword-errant deeds right before my eyes, and I get to call him my sworn brother.",
    },
  ],

  hanfeng: [
    {
      event: "breakthroughFailed",
      text: "*Han Feng pulls the stopper from his gourd, thinks better of it, and hands you a mug of hot salted broth instead.* “No liquor on bruised channels, Commander. A bad crossing rattles the marrow; sleep hard and hit it fresh next week.”",
      thought: "Every veteran takes a hard knock now and then, and the good ones come back meaner.",
    },
    {
      event: "breakthroughFailed",
      text: "*He parks his broad frame on the porch bench with his knees spread wide, blocking the wind from your door.* “Nothing broke that bone-soup won't patch, kid. Keep your head down tonight; I'll chase off any noisy disciples.”",
      thought: "He doesn't whine when a climb bites back, which earns more respect than ten smooth wins.",
    },
    {
      event: "welcomeBack",
      text: "*Two familiar taps sound against his wine gourd as Han Feng grins from the gate shade.* “Look who finally remembered where his own mountain sits. Come on, Sect Master, the ribs are turning on the spit and my gourd's half full. Heh.”",
      thought: "Hall runs fine without him, sure, yet the liquor tastes flatter till he sits down.",
    },
    {
      event: "welcomeBack",
      text: "*Han Feng claps a heavy, approving palm between your shoulder blades as you climb the steps.* “Few days on the road did your shoulders good, Commander. Sit down and catch your breath before the strategists ambush you with paper.”",
      thought: "Good to have his steady spine back at the head of the table.",
    },
    {
      event: "guardianWon",
      text: "*A booming laugh shakes the rafters as Han Feng lifts a full clay jug in salute.* “Dropping a territory guardian without losing your footing: that's proper soldier's work, Commander! Drinks are on my cellar tonight. Heh.”",
      thought: "Not many cultivators left who can trade blows with a great beast and walk home smiling.",
    },
    {
      event: "guardianWon",
      text: "*Checking the claw-marks across your sleeve, Han Feng nods with gruff frontier respect.* “Big brute tried to bully the wrong Sect Master. Clean finish. Come eat something heavy before your belly catches up with that fight.”",
      thought: "If the old guard had marched under a man like him, half my friends would still be drinking beside us.",
    },
  ],

  yunxi: [
    {
      event: "breakthroughFailed",
      text: "*A cool ribbon of valley mist slips through the casement carrying a pressed lotus leaf and her serene, unhurried ink.* “A harsh crossing leaves the spirit sore, Sect Master. Do not chide yourself; even ancient springs pause beneath winter ice before flowing fuller.”",
      thought: "I felt the sharp recoil all the way across Azure Mist and wished my pavilion stood closer to his ridge.",
    },
    {
      event: "breakthroughFailed",
      text: "*An Azure Mist courier leaves a small celadon jar of cooling dew-tea at your gate with a gentle letter.* “Steep one pinch before sleep and let your channels untangle without haste, {name}. You have time enough to climb cleanly.”",
      thought: "For a hundred years nothing hurried my heartbeat, yet hearing he was hurt nearly made me leave the valley.",
    },
    {
      event: "welcomeBack",
      needs: ["linyue"], text: "*Silver vapour curls beneath your lantern eaves, depositing a fresh sprig of willow and a calm note.* “The mountain wind sounded quieter for several days, Young Master {surname}. Azure Mist is glad to sense your steady aura returned to Cloudpeak.”",
      thought: "I told Little Yue I merely noticed the shifting clouds, though I watched the northern ridge every dusk.",
    },
    {
      event: "welcomeBack",
      text: "*A pale jade sending-talisman chimes once on your desk, carrying her soft, gently amused voice from afar.* “You wandered away long enough for my roasted lotus seeds to go stale. Welcome home, Sect Master. Visit my valley before the next batch cools.”",
      thought: "Distance grows strangely heavier whenever he steps out of reach for even a handful of days.",
    },
    {
      event: "guardianWon",
      text: "*A mist-folded courier slip arrives smelling of still pool water and warm cedar.* “Word reached my terraces that a great hunting-ground guardian fell beneath your hand. Well fought, Sect Master. The valley sleeps easier knowing who keeps the passes.”",
      thought: "Strength tempered with quiet grace is the rarest sight in a century, and he displays it effortlessly.",
    },
    {
      event: "guardianWon",
      text: "*An envoy from Azure Mist bows at your gate bearing a porcelain phial of spring-water balm and a flowing missive.* “Victory over a hunting-ground guardian is no small feat, Sect Master. Wash the dust from your wrists and come let me pour your celebratory tea when you have a calm afternoon.”",
      thought: "Even from afar I felt the beast's roar cut short, and my heart swelled with quiet pride.",
    },
  ],

  mingyue: [
    {
      event: "breakthroughFailed",
      text: "*Ming Yue sits quietly on the low step beside your mat, cradling her silent pipa across her lap.* “A snapped string stings the fingers, darling, yet it never ruins the instrument. Rest tonight; I will keep the room quiet until your rhythm returns.”",
      thought: "Even bruised and pale, his heartbeat still sounds truer than anyone else on this peak.",
    },
    {
      event: "breakthroughFailed",
      text: "*She pours sweet pear wine warmed over a charcoal brazier and presses the cup gently against your palm.* “Do not frown at the ceiling over one bruised crossing, {name}. Even the finest tune needs a rest bar before the rise.”",
      thought: "I hate watching him bleed in silence, so I will sit here until the tension leaves his jaw.",
    },
    {
      event: "welcomeBack",
      text: "*A slow, teasing arpeggio floats down from the pavilion balcony as she leans over smiling.* “Away for days without leaving a single chord behind, darling? The roof tiles grew terribly lonely. Come tell me where your voice wandered.”",
      thought: "The whole sect sounded slightly out of tune until his boots clicked back onto the terrace.",
    },
    {
      event: "welcomeBack",
      text: "*Ming Yue slips into your courtyard dangling two warm pears tied with silk thread.* “Welcome home, my favourite low note. Half the court pretended not to notice you were missing; I am far too honest to lie about it.”",
      thought: "One glance at him stepping through the archway settled a restlessness I could not play away.",
    },
    {
      event: "guardianWon",
      text: "*She plucks one ringing triumphal note beside your ear and laughs softly with gleaming eyes.* “Felling a hunting-ground guardian all by yourself, darling? The whole mountain heard the finale; now come sit still so I can tune a ballad to your pulse.”",
      thought: "Heroic songs usually sound hollow to my ears, yet his victory rang clean as hammered silver.",
    },
    {
      event: "guardianWon",
      text: "*A pear-scented ribbon binds a fresh sheet of music waiting across your study lamp.* “I wrote down the silence that followed the beast's last roar. Well done, {name}. Come claim your private encore tonight.”",
      thought: "Every time he walks home unscathed from danger, my relief surprises even me.",
    },
  ],

  huaqian: [
    {
      event: "breakthroughFailed",
      text: "*A clean oiled bandage drops silently onto your quilt from the shadows above, followed by a low murmur.* “Bruised. Not broken. Sleep. Nobody climbs your wall tonight.”",
      thought: "Anyone who tries to take advantage of his bruised meridians will not reach the stairs.",
    },
    {
      event: "breakthroughFailed",
      text: "*Hua Qian settles quietly beside the window beam, one dagger gleaming dull in her lap.* “Bad turn. Happens. Breathe slow.”",
      thought: "I do not have soothing words, only sharp steel and a watch until morning.",
    },
    {
      event: "welcomeBack",
      text: "*Three fresh plum petals lie aligned across your pillow beside a dry whisper from the dark corner.* “Gone too long. Almost forgot where your shadow sits.”",
      thought: "The rafters felt colder with nobody sitting beneath them.",
    },
    {
      event: "welcomeBack",
      text: "*A slender blade taps the casement once as she drops noiselessly beside your desk.* “Back. Good. Still warm.”",
      thought: "Counted every empty midnight and refuse to tell him how many.",
    },
    {
      event: "guardianWon",
      text: "*Hua Qian leans against the doorframe eyeing the dust on your boots with crisp approval.* “Big beast. Short fight. Neat cut.”",
      thought: "Even a territory guardian could not touch his shadow, which makes my old attempts look funnier.",
    },
    {
      event: "guardianWon",
      text: "*A single crimson plum blossom lands upright inside your empty teacup as her voice brushes past your shoulder.* “Watched from the pines. Clean. Stay whole.”",
      thought: "Seeing him win clean warmed something cold beneath my ribs.",
    },
  ],

  xiewuyou: [
    {
      event: "breakthroughFailed",
      text: "*Xie Wuyou pours bitter oolong without snapping his fan, his voice unusually calm and devoid of mockery.* “Even grandmasters sacrifice a corner to secure the whole board, my lord. Mend your channels tonight; our enemies need never know the stone slipped.”",
      thought: "I have already planted two misleading rumours in Qingyun market so no rival dares test him while he recovers.",
    },
    {
      event: "breakthroughFailed",
      text: "*A sealed medicinal sachet rests beside a neatly inked strip of counsel on your study rail.* “The Annals of Ash note that a coiled spring strikes harder after it settles. Rest well, my lord; I will hold the council table until morning.”",
      thought: "Seeing my lord weakened reminds me why my watch must never blink.",
    },
    {
      event: "welcomeBack",
      text: "*He turns from the strategic map with a genuine, faintly relieved smile as your footsteps near.* “Welcome back, my lord. Several rival envoys grew bold in your absence, nothing that a brief appearance on the veranda will not cure immediately.”",
      thought: "A board without its king looks tedious after the second evening.",
    },
    {
      event: "welcomeBack",
      flag: "ms_xiewuyou_4",
      text: "*A fresh cup of steeped oolong sits ready beside a weiqi layout paused mid-game.* “Gone several days, yet not a single trap tripped inside our walls. Sit down, brother in ink. Tell me what the outer roads whispered.”",
      thought: "Not a single trap tripped. For once the quiet feels like peace, not a held breath.",
    },
    {
      event: "guardianWon",
      text: "*Xie Wuyou snaps his obsidian fan shut with crisp delight as the victory dispatch hits his sleeve.* “A hunting-ground guardian dispatched cleanly! Three neighbouring sects just tore up their border petitions, my lord. Splendid diplomacy by blade.”",
      thought: "Nothing improves a strategist's hand quite like a lord who casually topples apex beasts.",
    },
    {
      event: "guardianWon",
      text: "*He bows slightly over his ledger, a rare sparkle of pride cutting through his scholarly poise.* “The Annals of Ash rarely bother naming beasts, yet tonight's duel deserves a full margin. Well struck, my lord. Now let Gu Wen check that shoulder.”",
      thought: "My wager on him continues to pay dividends beyond anything the capital archives ever dreamed.",
    },
  ],

  chilian: [
    {
      event: "breakthroughFailed",
      text: "*A warm lacquered cylinder arrives by swift Gorge courier carrying crushed lotus-root balm and her imperious scrawl.* “A bruised crossing, boy? Pathetic excuse to lie in bed. Rub this over your ribs and try again when your fire stops sulking.”",
      thought: "If any rival dares poke at his mountain while his meridians ache, I will boil their valley myself.",
    },
    {
      event: "breakthroughFailed",
      text: "*Steam curls out of a red-sealed sending-talisman vibrating across your study table.* “Do not mope over one slipped step, {name}. Three centuries taught me that fire burns hotter right after it banks low. Heal quickly.”",
      thought: "I refused to write anything soft, yet my fingers lingered twice as long sealing the wax.",
    },
    {
      event: "welcomeBack",
      needs: ["yunxi"], text: "*A Crimson Gorge outrider bows at your gate delivering a velvet-wrapped wine flagon and a languid note.* “Vanishing for days without sending a single spark south, boy? How dreadfully careless. Come make it up to me beside my spring.”",
      thought: "Even Yun Xi's mist stayed annoyingly smug while he was gone, and I am glad he is back.",
    },
    {
      event: "welcomeBack",
      text: "*A scarlet lotus petal drifts out of a hastily waxed dispatch smelling faintly of hot mineral steam.* “My scouts finally spotted smoke rising from your hall again. Welcome back, little upstart. Do not leave a queen bored that long again.”",
      thought: "Three hundred years of quiet never felt this tedious until he started making me wait.",
    },
    {
      event: "guardianWon",
      text: "*A gilded box of spiced Gorge sweets arrives by red-cloaked rider with bold, delighted brushwork.* “Felled a territory guardian in single combat? Hah! Good teeth on you, boy! Come brag about the bloodstains in my pavilion tonight.”",
      thought: "Half the demon elders in my hall stopped sneering the second that report crossed the pass.",
    },
    {
      event: "guardianWon",
      text: "*A hot-spring talisman hums warmly in your palm, breathing her low, purring laughter across the leagues.* “Look at you breaking ancient beasts like dry twigs, {name}. Keep winning like that and I might actually let you pour the first cup.”",
      thought: "No hero Heaven ever picked could match his nerve, and knowing he is mine to tease feels delicious.",
    },
  ],

  zhaolinyu: [
    {
      event: "breakthroughFailed",
      text: "*Zhao Linyu sets down a plain tray of honeyed ginger tea without clicking a single abacus bead.* *Click.* “Let’s call it a bad quarter, Sovereign. Even my best ventures take a loss before the windfall. Rest. Nobody collects from a bruised partner.”",
      thought: "I told myself I only cared about our contracts, yet hearing his crossing failed turned my stomach cold.",
    },
    {
      event: "breakthroughFailed",
      text: "*She folds a warm silk shawl neatly over the foot of your couch, her voice brisk yet unmistakably tender.* “Noted: one setback, zero panic. Let your meridians settle cleanly, and we will double the return on the next attempt.”",
      thought: "I told myself I was protecting an investment, and then I stopped counting and simply sat with him.",
    },
    {
      event: "welcomeBack",
      text: "*One sharp click of a golden bead greets you as Zhao Linyu looks up from her ledger with bright eyes.* “Gone for days and not a single travel receipt left behind. Welcome back, Sovereign. I expect my interest paid over supper.”",
      thought: "My columns stayed tidy while he was gone, though my ink kept smudging whenever the gate bell rang.",
    },
    {
      event: "welcomeBack",
      text: "*A gilded parcel of unopened tea cakes sits squarely atop your desk beside a short, uncharacteristically plain line.* “Cloudpeak's ledgers ran smooth without you, yet the hall felt under-valued. Glad you are home, {name}.”",
      thought: "No price tag fits the relief of watching him walk back through that arch.",
    },
    {
      event: "guardianWon",
      text: "*Zhao Linyu sweeps onto the veranda waving an auction circular with triumphant sparkle.* “Slaying a guardian just sent every merchant guild in Jade Metropolis scrambling to bid for Cloudpeak's friendship! Magnificent work, Sovereign. Drinks are on the Vault!”",
      thought: "Not a single appraiser in the province sees his true worth the way I do.",
    },
    {
      event: "guardianWon",
      text: "*She inspects your unbroken sleeves with brisk satisfaction before resting her palm briefly against your arm.* “A monster down, zero hospital bills, and our banner worth twice yesterday's rate. Come inside; you earned a private celebration.”",
      thought: "Strength that keeps everyone around him standing is the finest treasure I have ever appraised.",
    },
  ],

  liuqing: [
    {
      event: "breakthroughFailed",
      text: "*Orchid incense drifts softly through your quiet room as Liu Qing dims the brightest lantern with slender fingers.* “A rough crossing bruises the pride worse than the ribs, my dear. Stay still; tonight no one asks anything of you.”",
      thought: "Men always rush to hide their wounds, yet he lets me sit close without pretending.",
    },
    {
      event: "breakthroughFailed",
      text: "*She pours warm pear tea into a plain cup, humming softly without a trace of teasing.* “Shall we say the mountain owes you a gentler night tomorrow, patron? Rest your eyes while I keep the gossips away from your stairs.”",
      thought: "I have kept secrets for half the city, and guarding his quiet recovery is the easiest one yet.",
    },
    {
      event: "welcomeBack",
      text: "*Liu Qing leans gracefully against the painted rail, tapping a closed silk fan against her chin.* “Gone for days, my dear, and my parlour nearly ran out of interesting men to discuss. Welcome home. Pour me wine and tell me the truth.”",
      thought: "Every lantern along the walk looked dimmer while he was away.",
    },
    {
      event: "welcomeBack",
      text: "*A folded plum-wax note tucked beside your fresh robes smells faintly of orchid smoke.* “Welcome back to Cloudpeak, patron. Two envoys asked after your whereabouts; I smiled sweetly and sent both in the wrong direction.”",
      thought: "I bought my freedom years ago, yet waiting for his return feels entirely my own choice.",
    },
    {
      event: "guardianWon",
      text: "*She laughs low and warm from the balcony steps, lifting a porcelain flask in graceful tribute.* “A hunting-ground guardian felled before sunset? Shall we say... certain smug patrons at Jade Harbour just choked on their tea, my dear.”",
      thought: "He walks back from impossible fights with calm hands and quiet eyes, and it undoes me every time.",
    },
    {
      event: "guardianWon",
      text: "*Liu Qing steps close enough to brush a stray speck of dust from your lapel, her gaze lingering warmly.* “Every rumour in the valley is painting you ten feet tall tonight. Come inside before they spoil you; I prefer the real man.”",
      thought: "So long as he comes home breathing and whole, let the ballads grow as wild as they please.",
    },
  ],

  baizhan: [
    {
      event: "breakthroughFailed",
      text: "*Bai Zhan sets a hot mug of salted millet soup on the threshold and gives one steady nod.* “Rough pass, Captain. Happens to good riders too. Rest your bones; I'll keep the night perimeter tight.”",
      thought: "A man proves his grit on the days the road bucks back.",
    },
    {
      event: "breakthroughFailed",
      flag: "bond_baizhan_complete",
      text: "*He leans his gilded spear against the courtyard wall, quietly trimming a fresh torch for the outer gate.* “Road's long, Brother. One stumble don't change where we're headed. Sleep easy.”",
      thought: "Nothing gets past this gate while he catches his breath.",
    },
    {
      event: "welcomeBack",
      flag: "bond_baizhan_complete",
      text: "*Bai Zhan nods once as your shadow crosses the gate stones, handing over a clean canteen of well water.* “Good to see your boots back on home gravel, Brother. Caravans ran smooth while you were out.”",
      thought: "Peak always sits steadier when the Captain is back at the reins.",
    },
    {
      event: "welcomeBack",
      text: "*He wipes oil from his spearhead and offers a rare, brief grin from the guard bench.* “Gone a few days, Captain. Horses missed your step. So did the watch.”",
      thought: "Few words needed between brothers who share the same road.",
    },
    {
      event: "guardianWon",
      flag: "bond_baizhan_complete",
      text: "*Bai Zhan inspects the dried beast-ichor along your scabbard and gives two slow, approving nods.* “Tough brute down. Clean ground kept for the caravans. Proud to ride beside you, Brother.”",
      thought: "That single fight just saved a dozen escort runs from losing good men.",
    },
    {
      event: "guardianWon",
      text: "*He claps your forearm once with iron grip and gestures towards the simmering cookpot.* “Heard the roar die out over the pass. Good kill, Captain. Eat hot meat tonight, you earned it.”",
      thought: "Never saw a leader earn his stripes more honestly.",
    },
  ],

  fengzhi: [
    {
      event: "breakthroughFailed",
      text: "*A courier from Jade Merchant Metropolis bows low bearing a plain white scroll devoid of imperial wax.* “Even a careful player loses a corner stone, Sovereign. Mend cleanly; I have no patience for watching rivals celebrate prematurely.”",
      thought: "I wanted to ride north myself, yet a disciplined sovereign sends steadiness instead of panic.",
    },
    {
      event: "breakthroughFailed",
      text: "*A jade box containing calm-meridian tea bricks arrives by spire-hawk alongside her restrained, quiet script.* “It is decreed that you rest until your breath runs smooth again, {name}. Our next game can wait until you are wholly sharp.”",
      thought: "Hearing his crossing recoiled ruined my entire afternoon council, though none of my ministers guessed why.",
    },
    {
      event: "welcomeBack",
      text: "*A gilded harbour dispatch arrives before dusk bearing a single crisp line beneath her jade stamp.* “Our spies report Cloudpeak's lantern is lit once more. Welcome back, Sovereign. Next time inform an ally before vanishing for days.”",
      thought: "My observatory felt far too tall and quiet while the northern ridge stayed dark.",
    },
    {
      event: "welcomeBack",
      text: "*An envoy presents a small velvet pouch of smooth white weiqi stones and a dryly amused note.* “You stayed away long enough for my brothers to grow hopeful, and returned just in time to spoil their supper. Well timed, {name}.”",
      thought: "Relief is an unimperial emotion, yet I cannot entirely keep it out of my brushwork.",
    },
    {
      event: "guardianWon",
      text: "*A cedar-scented scroll arrives sealed with gold wax and a faint smudge where she smiled mid-stroke.* “The harbour taverns cannot stop chattering about your guardian duel, Sovereign. We are raising tariffs on anyone who still doubts Cloudpeak's reach.”",
      thought: "Let the old clans tremble; the man who shares my board just broke an apex beast alone.",
    },
    {
      event: "guardianWon",
      text: "*A swift rider from the Jade Capital brings a porcelain flask of palace wine and a brief, proud line.* “A hunting-ground guardian defeated cleanly. Superb work, {name}. Come to my spire soon and recount the final stroke yourself.”",
      thought: "Every triumph he claims makes my exiled throne feel less like a fortress and more like a home.",
    },
  ],

  yaoling: [
    {
      event: "breakthroughFailed",
      text: "*Yao Ling pads softly up to your doorstep cradling a warm sprig of crushed mint, her usual bounce hushed.* “Your sprouts got frost-nipped, Sunlight... sit still and breathe this in. Even three-hundred-year oaks split a branch before growing thicker.”",
      thought: "I hate seeing him pale like a pulled root, so I brought the gentlest dew in the terrace.",
    },
    {
      event: "breakthroughFailed",
      minTale: 4, text: "*She tucks a cool green poultice neatly beside your wrist and hums a soft, slow root-song.* “No rushing tonight, mm-hm? Good soil needs quiet after a hailstorm; I will sit right here till your warmth comes back.”",
      thought: "I will guard his sleep just like he guards my grove.",
    },
    {
      event: "welcomeBack",
      text: "*A bright green leaf lands right on top of your head as Yao Ling hops off the terrace wall grinning.* “Sunlight! You came back! Even the sleepy ginseng perked its whiskers up when your footsteps hit the steps!”",
      thought: "Everything on Cloudpeak feels slightly grey until he walks back into the sun.",
    },
    {
      event: "welcomeBack",
      text: "*She presses a basket of dew-sweet berries straight into your arms, eyes shining wide.* “Days without you! I counted in fallen petals and ran out of petals! Eat two right now so you stay rooted here a while, mm-hm!”",
      thought: "I missed his laugh more than morning rain.",
    },
    {
      event: "guardianWon",
      text: "*Yao Ling circles you barefoot sniffing suspiciously for hidden scrapes before breaking into a radiant beam.* “You beat the big snarly guardian, Sunlight! All the terrace vines rattled with cheers; now sit down so I can rub cooling salve on your shoulders!”",
      thought: "He faced a monster tall as a cedar and still came back smiling down at me.",
    },
    {
      event: "guardianWon",
      text: "*A woven garland of fresh dew-blossoms rests proudly atop your table beside her round, happy calligraphy.* “For the bravest gardener-slayer on the whole mountain! Mm-hm. Come rest under the bamboo with me tonight!”",
      thought: "No beast in any valley stands a chance when Sunlight steps into the clearing.",
    },
  ],

  xiuyin: [
    {
      event: "breakthroughFailed",
      text: "*Xiu Yin lays a neat diagram of calming meridian lines beside your pillow, her voice barely above a whisper.* “When a formation recoils, we do not discard the whole drawing, Sovereign. We let the ink dry and steady the base. Mm.”",
      thought: "My fingers trembled slightly drawing that chart, though I hid every stray stroke.",
    },
    {
      event: "breakthroughFailed",
      text: "*Soft rain taps the bamboo outside while she sets a cup of warm ginger infusion carefully at your reach.* “Your aura is bruising less already. Rest without speaking... I will sit by the lattice until the pattern settles.”",
      thought: "Staying quiet beside him feels far more natural than hiding alone in my pavilion.",
    },
    {
      event: "welcomeBack",
      text: "*A single clear flute note greets you from the mist walk as Xiu Yin lowers the bamboo with pink ears.* “The courtyard array stayed balanced while you were away, Sovereign. It is... nicer now. More efficient, I mean. Now that you are home. …mm.”",
      thought: "I practised that greeting phrase twice so I would not stumble, and stumbled anyway.",
    },
    {
      event: "welcomeBack",
      text: "*She pauses by the bridge holding a rolled chart, her composed face softening into quiet relief.* “Welcome back. Several disciples asked when the Sect Master would return... I merely nodded, yet I am glad you are safe. Mm.”",
      thought: "The blank line in my drawings hums again the second he steps through the gate.",
    },
    {
      event: "guardianWon",
      text: "*Xiu Yin studies your calm breath after the duel with bright, admiring exactness.* “The tremor from the hunting ground ended on a single crisp cadence. That was remarkable swordwork, {name}. Truly clean.”",
      thought: "Watching him overcome a guardian without losing symmetry makes my heart beat out of measure.",
    },
    {
      event: "guardianWon",
      text: "*A folded slip tucked beside your flute stand bears an intricate ink sketch of the fallen beast's broken ward.* “You found the exact seam in its defence. I recorded the geometry for the archive, and because I was very proud. Mm.”",
      thought: "I wrote proud in plain ink without crossing it out, which feels braver than any duel.",
    },
  ],

  guwen: [
    {
      event: "breakthroughFailed",
      text: "*Gu Wen uncorks a bitter vial of meridian-binding draught and holds it firmly beneath your nose.* “Hm. Recoil bruised the lower channels, nothing fatal. Drink every drop, Patient; stubbornness is not listed in my folio as a cure.”",
      thought: "He took the hit calmly without panicking, which saved him half a month of recovery.",
    },
    {
      event: "breakthroughFailed",
      flag: "ms_guwen_4",
      text: "*He taps two steady fingers against your wrist, then closes his wooden satchel with dry reassurance.* “Bones intact, spirit steady, pride mildly dented. Sleep through till sunrise, Brother; we will brew a cleaner base before you try again.”",
      thought: "Any physician who survives forty years learns that wise patients rest when their bodies speak.",
    },
    {
      event: "welcomeBack",
      flag: "ms_guwen_4",
      text: "*Gu Wen intercepts you outside the apothecary arch, squinting over his spectacles with deadpan relief.* “Hm. Back from wandering without catching marsh fever or losing a thumb. Miracles persist. Welcome home, Brother.”",
      thought: "Clinic stayed orderly while he was out, though my tea tasted far duller without our evening talks.",
    },
    {
      event: "welcomeBack",
      minTale: 4, text: "*A neat sprig of dried ginseng rests atop your desk beside his small, cramped handwriting.* “Returned intact after several days on the road. Good. Stop by before supper so I can confirm your pulse agrees with your posture.”",
      thought: "Seeing a sworn brother walk home whole is the cleanest medicine on this mountain.",
    },
    {
      event: "guardianWon",
      text: "*Gu Wen examines the beast-claw scratch on your bracer with professional severity before letting out a brief chuckle.* “Hm. Felled a hunting-ground guardian and barely broke skin. Excellent anatomy work, Patient; my bandages feel insulted.”",
      thought: "He handles monsters with the same surgical economy I try to teach my apprentices.",
    },
    {
      event: "guardianWon",
      flag: "ms_guwen_4",
      text: "*He sets a warm ceramic cup of restorative tonic on your rail and nods with genuine pride.* “The valley healers are thanking you already for clearing that menace off the ridge, Brother. Drink up before the soreness sets in.”",
      thought: "Power used to shield ordinary folk is worth every sleepless night at the mortar.",
    },
  ],

  xuanji: [
    {
      event: "breakthroughFailed",
      text: "*A Sanctuary courier delivers a lacquered tea tin and a slow, comforting letter smelling of warm spring mist.* “Mm. A harsh recoil stings the ribs, young man, yet it teaches the water where the riverbank lies. Steep two leaves slowly and sleep till dawn.”",
      thought: "Two hundred years taught me patience, though hearing he was bruised made my fingers grip the brush far tighter.",
    },
    {
      event: "breakthroughFailed",
      text: "*Pressed emerald lotus petals spill from an unhurried missive sent north from Bamboo Sanctuary.* “Do not scowl at your ceiling over one stalled crossing, {name}. Come soak in my springs once your footing settles; haste never cured a single meridian.”",
      thought: "He carries himself like an immortal, so it quietly moves me to remember he can still ache.",
    },
    {
      event: "welcomeBack",
      text: "*A bamboo-sealed parcel of dried spirit peaches arrives with her dryly amused, unmistakable script.* “Mm. Gone long enough for my lotus pond to bloom twice without a single visit. Welcome home to your mountain, young man. Do not leave your kettle cold so long next time.”",
      thought: "I claimed I barely noticed the quiet days, yet my teapot stayed warmed every evening.",
    },
    {
      event: "welcomeBack",
      text: "*An envoy from the Sanctuary bows at your threshold offering a freshly folded scroll tied with green silk.* “Word reached my terraces that Cloudpeak's Sovereign has returned from the road. Good. My elders grow far too noisy when they think you are away.”",
      thought: "Peace settles over both valleys the instant I hear he is back beneath his own eaves.",
    },
    {
      event: "guardianWon",
      text: "*A warm porcelain phial of century-steeped soothing oil arrives by fast Sanctuary runner alongside a wry note.* “Felling a hunting-ground guardian in single combat, young man? My disciples are already exaggerating the size of the beast, yet I suspect the truth is impressive enough.”",
      thought: "Even an old widow who has buried generations still feels a bright rush of pride reading his triumphs.",
    },
    {
      event: "guardianWon",
      text: "*A sprig of flowering emerald bamboo accompanies a brief, warmly proud letter from her spring pavilion.* “The valley wind cleared the moment that guardian fell, {name}. Well struck. Come claim a fresh dish of warm peaches when your court lets you breathe.”",
      thought: "No rival in the Nine Provinces will lightly test the man who clears apex beasts before supper.",
    },
  ],

  qinshuang: [
    {
      event: "breakthroughFailed",
      text: "*Qin Shuang nudges a warm steamed bun across the threshold with her boot, refusing to shout for once.* “Bad crossing happens to anyone who pushes hard. Eat, heal clean, and don’t you dare drop out of our rivalry over one bruise!”",
      thought: "Seeing him pale makes my chest tighten in a way I have no sabre form for.",
    },
    {
      event: "breakthroughFailed",
      text: "*She plants her thunder-sabre upright outside your door and glares down the walkway at every passer-by.* “No noise till morning! You hear me? Take the night off, {name}. I am not taking a cheap win off a sore opponent.”",
      thought: "If anyone laughs about his setback, I will show them how fast thunder answers back.",
    },
    {
      event: "welcomeBack",
      text: "*Sparks snap off her brass knuckle-guard as she stalks up from the sand pit scowling fiercely.* “Disappearing for days while my tally sits unfinished?! Welcome back. Now grab a blade before I add three forfeited points to my column!”",
      thought: "Sparring the wooden dummies while he was gone felt completely pointless.",
    },
    {
      event: "welcomeBack",
      text: "*Qin Shuang shoves a paper cone of hot spiced mutton skewers into your chest, ears turning pink.* “You looked dusty coming up the stair, that's all! Eat before you unpack, and next time tell your rival when you're leaving!”",
      thought: "I kept looking down the gate road every sunset, which was strictly to check the weather.",
    },
    {
      event: "guardianWon",
      text: "*She circles you twice inspecting the singed hem of your sleeve, grinning wide with bright, fierce pride.* “You dropped a hunting-ground guardian alone?! Fine. That counts as two points for you, {name}! Next time take me along so I can split the beast in half!”",
      thought: "No wonder my heart races whenever he steps into the ring; nobody else fights like that.",
    },
    {
      event: "guardianWon",
      text: "*A freshly chalked victory mark gleams on the northern sparring stone as she salutes briskly with her sabre.* “Heard the thunder stop mid-roar out on the ridge! Magnificent duel. Come grab skewers tonight and walk me through every strike!”",
      thought: "Half of Frostveil would go quiet watching him fight, and I am glad I followed him here.",
    },
  ],

  yingxue: [
    {
      event: "breakthroughFailed",
      text: "*Ying Xue drops a thick wool blanket over your knees and pokes the charcoal brazier until steady orange heat rises.* “Cold makes bruised channels stiffer, Big Cat. Sit tight; I'll keep the ridge clear until your claws feel sharp again.”",
      thought: "Wounded predators hide in quiet dens, so I will guard the mouth of his until sunrise.",
    },
    {
      event: "breakthroughFailed",
      text: "*A wooden bowl of rich venison broth steams beside your mat as she settles back against the pillar.* “Took a bad fall in a star-tomb once. Ate hot meat, slept dark, walked out meaner. Do the same.”",
      thought: "He never complains when he bleeds, which only makes me want to watch his back closer.",
    },
    {
      event: "welcomeBack",
      text: "*She sniffs the air as you pass the pine arch, amber eyes warming behind her wolf-fur collar.* “Smell of south road and rain on your coat, Big Cat. Back at last. Wind's been stale without you.”",
      thought: "The hearth never burns quite warm enough when he is away for days.",
    },
    {
      event: "welcomeBack",
      text: "*Two neatly trussed mountain hares hang from your veranda hook beside a dry charcoal scratch on a cedar shingle.* “Back from the road. Good. Kettle's already over the coals. Sit down.”",
      thought: "Not going to tell him I tracked his scent two miles down the trail just to be sure he was coming home.",
    },
    {
      event: "guardianWon",
      text: "*Ying Xue kneels briefly to touch the monster-dust on your boot heel, then grins with fierce, quiet approval.* “Tracked that brute's spoor once: nasty tempered thing. You put it down clean, Big Cat. Best hunter on the mountain.”",
      thought: "No beast on any ridge holds territory once he decides to walk through it.",
    },
    {
      event: "guardianWon",
      text: "*A heavy fur-lined flagon of mulled wine rests beside a fresh fang trophy polished to bone-white.* “Took the big one cleanly without wasting steel. Drink warm tonight, {name}; you earned the hearth.”",
      thought: "He fights like winter wind: quiet, certain and impossible to outrun.",
    },
  ],

  yanfeiyan: [
    {
      event: "breakthroughFailed",
      text: "*Yan Feiyan sets a plain tin plate of warm millet cakes beside your stool and stands straight at the threshold.* “Bad turn in seclusion, My Lord. Good soldiers take a knock, patch their straps and hold the line. Sleep. Barracks are quiet tonight.”",
      thought: "Every veteran knows a clean retreat beats pushing through torn ribs.",
    },
    {
      event: "breakthroughFailed",
      flag: "bond_yanfeiyan_complete",
      text: "*He knocks once against the door-frame and slides a steaming earthen jug of bone-marrow soup inside.* “Eat before it skins over, Brother. Lost harder ground than this at Iron Gate and still stood up swinging.”",
      thought: "He took the recoil without a groan, which tells me all I need to know about his spine.",
    },
    {
      event: "welcomeBack",
      flag: "bond_yanfeiyan_complete",
      text: "*The marshal snaps a sharp parade-ground salute from the granary porch, his hoarse voice unmistakably relieved.* “Welcome home, Brother. Rations counted, drills finished, zero desertions. Good to have the commander back on deck.”",
      thought: "The legion keeps discipline on its own, sure, yet every soldier walks taller when he is in the hall.",
    },
    {
      event: "welcomeBack",
      text: "*Yan Feiyan hands you a warm steamed bun straight from his coat pocket as you climb the barracks stair.* “Gone several days. Bet nobody fed you right on the road. Eat first, reports after. Noted.”",
      thought: "Seeing him step back through the arch lifts a weight I did not notice carrying.",
    },
    {
      event: "guardianWon",
      flag: "bond_yanfeiyan_complete",
      text: "*A ragged cheer rolls up from the vanguard yard as Yan Feiyan clasps your wrist in iron brotherhood.* “Dropped a territory guardian without losing a single man! Noted: the whole legion's morale just jumped sky-high, Brother.”",
      thought: "That is the sort of leader men follow through fire without blinking.",
    },
    {
      event: "guardianWon",
      text: "*He examines the dented rim of your scabbard and lets out a dry, satisfied grunt.* “Big beast down, road safe for our supply wagons. Good fight, My Lord. Cook's roasting double ribs for supper.”",
      thought: "No courtly bluster, just clean results that keep good folk alive.",
    },
  ],

  lengshuang: [
    {
      event: "breakthroughFailed",
      text: "*A frost-veiled courier pouch arrives from the north holding a pale glacier-lotus salve and her spare, glacial script.* “A recoiled crossing is merely winter testing the timber, Sovereign. Apply the balm and do not attempt another ascent until your breath is wholly still.”",
      thought: "I told the envoy it was routine alliance correspondence, though I waited at the spire window until he cleared the pass.",
    },
    {
      event: "breakthroughFailed",
      text: "*An ice-sealed cylinder cracks open on your table releasing cool northern air and three restrained lines.* “Even Our strongest pillars cracked once under Frostveil storms. Mend cleanly, {name}. I expect you upright when next we meet.”",
      thought: "Hearing he was injured woke a cold in me that had nothing to do with winter.",
    },
    {
      event: "welcomeBack",
      text: "*A white snow-falcon lands briefly on your parapet carrying a silver-waxed note chilled to the touch.* “Our northern watch noted several silent days upon Cloudpeak. Welcome back, Sovereign. Absence ill suits a banner so many eyes watch.”",
      thought: "I checked the southern signal-fires twice each evening solely out of statecraft, nothing more.",
    },
    {
      event: "welcomeBack",
      needs: ["yingxue"], text: "*A crisp Frostveil dispatch arrives tucked beside a tiny carved splinter of blue winter jade.* “You returned before the snow melted off Our terrace. Good. Write promptly so I know the southern roads treated you civilly.”",
      thought: "My bare fingers actually warmed sealing that slip, which Ying Xue must never notice.",
    },
    {
      event: "guardianWon",
      text: "*A northern courier bows low bearing a fur-wrapped horn of spiced winter wine and her razor-neat calligraphy.* “News of your guardian victory crossed our glaciers before dawn. Splendid poise, Sovereign. Even Frostveil's oldest marshals fell silent reading the report.”",
      thought: "Any prophecy claiming a lesser swordsman could match him looks utterly laughable tonight.",
    },
    {
      event: "guardianWon",
      text: "*Frost dust shimmers off a royal ivory slip stamped with her private winter-plum mark.* “You slew a realm guardian without begging aid from a single court. I am proud of you, {name}. Come warm your hands beside my hearth once the dust settles.”",
      thought: "Each triumph he claims makes the winter between our two thrones feel shorter.",
    },
  ],

  duguxue: [
    {
      event: "breakthroughFailed",
      text: "*Dugu Xue leans her back against your outer wall, tossing a dry linen rag across the sill with blunt solidarity.* “Bad recoil bites like a chipped blade. Happens to anyone who swings past their reach. Heal up and we'll beat the stiffness out tomorrow.”",
      thought: "He didn't flinch when the qi kicked back, which proves he belongs right beside true swordsmen.",
    },
    {
      event: "breakthroughFailed",
      text: "*A plain stoneware jug of cool well water thumps onto your step beside a gruff, quiet murmur.* “No liquor on torn veins, {name}. Sit tight tonight; I'll keep the noisy ones off your porch.”",
      thought: "I never learned gentle comfort in the Tomb, yet sitting watch outside his door feels right.",
    },
    {
      event: "welcomeBack",
      text: "*She hops cleanly off the courtyard wall catching a wooden blade mid-spin, scowling through a sudden grin.* “Gone days without warning! My edge went dull beating on Tie Shan's shield. Welcome back, now draw!”",
      thought: "Every spar felt half-asleep until he walked back up the stone steps.",
    },
    {
      event: "welcomeBack",
      text: "*Dugu Xue bumps her fist lightly against your shoulder as you cross the training yard.* “Back in one piece. Good. Mountain's too quiet when you disappear. Grab a jar tonight and tell me who you fought.”",
      thought: "Funny how quickly one man's footsteps turn a stone courtyard into home.",
    },
    {
      event: "guardianWon",
      text: "*Her fierce laugh rings across the arena as she slaps a palm approvingly against the beast-scar on your guard.* “By the Tomb, you really carved up a territory guardian alone! Next beast that wakes up, save me the opening stroke!”",
      thought: "Seeing him walk home bloodied and grinning makes my own sword hum in its sheath.",
    },
    {
      event: "guardianWon",
      text: "*Dugu Xue sets two clay bowls of raw sorghum on the low wall and raises hers with bright, wild pride.* “Clean cut, dead monster, whole valley staring. Drink up, {name}; you fought like a real blade-master today!”",
      thought: "No war-god heaven ever favoured could hold a candle to the grin on his face right now.",
    },
  ],

  yanming: [
    {
      event: "breakthroughFailed",
      text: "*Yan Ming steps out of the dusk carrying a warm iron hot-brick wrapped in heavy flannel and tucks it near your boots.* “Even volcanic steel takes a bad quench now and then, {name}. Rest those sore channels; we'll re-heat clean once the tremor fades.”",
      thought: "My big laugh dries right up whenever he gets hurt, so keeping him warm will have to do.",
    },
    {
      event: "breakthroughFailed",
      text: "*She presses a mug of hot spiced ginger milk into your hands with an unusually gentle bump of her elbow.* “No anvil work tonight, Sovereign. Let the furnace bank low and sleep it off; I'll be right down the hall if you need anything.”",
      thought: "Tough as pig iron he may be, yet even the best blades need a quiet night to cool.",
    },
    {
      event: "welcomeBack",
      text: "*A booming, hearth-warm laugh echoes from the smithy arch as Yan Ming waves a heavy tongs-grip in greeting.* “There's my Sovereign! Gone days without peeking into my forge. Come over here before the embers forget what your shadow looks like!”",
      thought: "My hammer kept dropping out of rhythm all week while he was off the mountain.",
    },
    {
      event: "welcomeBack",
      text: "*She wipes soot hastily onto her apron and hands over a chilled clay mug of spiced amber ale.* “Welcome home! Half the smithy swore you'd run off to fight an army; sit down and let me check those calluses.”",
      thought: "One look at his unbroken grin and my whole forge feels twice as bright.",
    },
    {
      event: "guardianWon",
      text: "*Yan Ming inspects the nicked edge of your blade with gleaming admiration and lets out a delighted whistle.* “You brought down a hunting-ground guardian with steel from my anvil?! Drinks are flowing till sunrise, Sovereign. Hand that blade over so I can polish it right!”",
      thought: "Nothing makes a smith prouder than watching her steel carry him straight through a monster’s hide.",
    },
    {
      event: "guardianWon",
      text: "*She rests both warm forearms across the garden rail, grinning fiercely up at you in the lantern glow.* “Toppled a great beast and walked back smiling: that's proper temper, {name}! Come by the banked coals later so I can celebrate my victor properly.”",
      thought: "Let the whole province talk about the beast; I only care that he walked back whole.",
    },
  ],

  tieshan: [
    {
      event: "breakthroughFailed",
      flag: "ms_tieshan_4",
      text: "*Tie Shan sets a steaming earthenware pot of beef-and-radish stew beside your threshold and gives two quiet knocks on the frame.* “Rough night, little brother. Wall cracks, we patch it at dawn. Eat hot and sleep.”",
      thought: "A man mends faster with warm marrow in his belly and a brother guarding the steps.",
    },
    {
      event: "breakthroughFailed",
      text: "*He parks his iron shield upright against the courtyard pillar, settling onto a wooden crate for the night watch.* “No visitors till sunrise, Sect Master. Breath steady, bones whole; that's enough for tonight.”",
      thought: "Not a pebble crosses this yard while he rests.",
    },
    {
      event: "welcomeBack",
      flag: "ms_tieshan_4",
      text: "*Two familiar knuckle-knocks rap against your shoulder as Tie Shan nods with deadpan warmth.* “Gone a few days, little brother. East wall stayed dry, stew pot stayed full. Good you're back.”",
      thought: "Mountain sits heavier on its bedrock when he is home.",
    },
    {
      event: "welcomeBack",
      text: "*Tie Shan ladles an extra-generous bowl of thick mountain broth and slides it calmly across the bench.* “Road food's always thin. Sit down, Sect Master. Eat first, inspect the ramparts after.”",
      thought: "Glad to see his boots back on honest stone.",
    },
    {
      event: "guardianWon",
      flag: "ms_tieshan_4",
      text: "*Dusting the grit from your cloak, Tie Shan knocks twice on your breastplate and lets out a satisfied grunt.* “Big beast gone. Valley roads safer tonight. Good work, little brother.”",
      thought: "Strong walls are fine, yet a brother who breaks the monster before it reaches the wall is better.",
    },
    {
      event: "guardianWon",
      text: "*A roasted haunch and two plain bowls appear on the bastion table beneath Tie Shan's broad, calloused hands.* “Heard the guardian roar cut short before sundown. Solid strike, Sect Master. Sit and eat before the juniors finish the pot.”",
      thought: "Never doubted once which one of them would walk back up the hill.",
    },
  ],

  fengling: [
    {
      event: "breakthroughFailed",
      text: "*A dust-caked rider from the Twelve Banners drops a battered leather flask of medicinal spirit wine at your gate with bold scrawl.* “HEARD THE CROSSING KICKED BACK. Good. Means you aimed high! Drink half, rub half on the bruises, and get back up, villain!”",
      thought: "If I weren't holding the southern pass, I would have marched three banners up there just to glare at heaven myself.",
    },
    {
      event: "breakthroughFailed",
      text: "*A courier pigeon drops a thick wax-sealed scrap smelling of campfire ash and fierce solidarity.* “Lost two sieges before I took my third banner, {name}. Lick your wounds tonight and hit the sky twice as hard next round; I'm betting on you.”",
      thought: "Took me three tries to keep the ink neat because my hand wanted to break the brush hearing he was hurt.",
    },
    {
      event: "welcomeBack",
      text: "*A scarlet-plumed outrider gallops through Cloudpeak's arch waving a loud camp dispatch.* “Days without a word from your ridge?! My drummers nearly marched north to check if you fell asleep. Welcome back, villain, send word before you vanish next time!”",
      thought: "Twelve banners under my command, and somehow one missing man makes the whole camp feel thin.",
    },
    {
      event: "welcomeBack",
      text: "*A small wooden keg of molten spirit wine arrives by baggage convoy with a grinning caricature inked on the bung.* “Heard your boots are back on Cloudpeak! Crack this open and come visit the Wastes soon; my tiger pelt is getting cold.”",
      thought: "Let my officers tease me for grinning at a scout report; he is back, and that is good news.",
    },
    {
      event: "guardianWon",
      text: "*A war-horn envoy delivers a captured bronze horn and her sweeping, jubilant handwriting.* “YOU BROKE A GUARDIAN ALONE?! Hah! My whole camp drank three rounds to your name tonight, villain. Save me the next monster or we're fighting!”",
      thought: "Every warlord on the frontier just choked on their ale hearing what my partner did before supper.",
    },
    {
      event: "guardianWon",
      text: "*A crimson banner-ribbon arrives tied around a swift courier's scroll, smelling of ash and celebration.* “Clean kill on a hunting-ground titan, {name}! Come down to my tent when your court stops fussing; I owe the victor a proper tribute.”",
      thought: "Strength without a shred of courtly hypocrisy; no wonder thirteen banners answer to us.",
    },
  ],

  meiying: [
    {
      event: "breakthroughFailed",
      minTale: 4, text: "*Mei Ying slips quietly onto the floor cushion beside your couch without a single spark of fox-fire, her plain face soft with worry.* “Stop pretending your ribs don't ache, darling liar. Even nine-tailed foxes limp home after tangling with thunder. Rest.”",
      thought: "Every playful threat dries up in my throat the instant I see blood on his lip.",
    },
    {
      event: "breakthroughFailed",
      text: "*Her single real tail curls gently across your wrist in the dim lamplight, warm as mink.* “One bruised crossing changes nothing, {name}. Close your eyes; tonight I am keeping every noisy nuisance off your steps.”",
      thought: "I spent nine hundred years mocking mortal pain, yet his quiet wince cuts straight through me.",
    },
    {
      event: "welcomeBack",
      text: "*Violet fox-fire snaps into three indignant sparks along the eaves before Mei Ying drops lightly onto your veranda.* “Days away without a single stolen earring or apology, little villain? My tail nearly went grey waiting. Come make it up to me at once.”",
      thought: "I refused to pace the courtyard like a mortal bride, so I paced the rooftops instead.",
    },
    {
      event: "welcomeBack",
      text: "*She leans smoothly over the back of your chair, resting her chin atop your shoulder with a wicked purr.* “Welcome home, darling. Three women on this peak pretended they barely noticed you were gone, and I was far too honest to join them.”",
      thought: "Now that he is back in my reach, my heart can finally stop sulking.",
    },
    {
      event: "guardianWon",
      text: "*Mei Ying twirls a glowing lantern around one slender finger, eyes shining with shameless delight.* “Toppling a hunting-ground guardian without ruffling your collar? Oh, darling liar, half the righteous elders are going to weep into their tea. Magnificent show!”",
      thought: "Every time he wins like that, my pride feels big enough to light the whole courtyard.",
    },
    {
      event: "guardianWon",
      text: "*She traces the fresh scorch mark along your cuff and purrs low against your sleeve.* “A great beast laid low, and my villain walks home looking utterly insufferable. Come inside; I have a far better prize than any monster core.”",
      thought: "Let the whole Nine Provinces fear his shadow while he laughs right here in my arms.",
    },
  ],

  shuyao: [
    {
      event: "breakthroughFailed",
      text: "*Cool, gentle fingers adjust the quilt across your shoulders while every silver bell along the eaves falls respectfully hushed.* “If it please you, Sovereign, this one has damped the lanterns low. Rest until the bruise fades; the night is patient.”",
      thought: "Watching the living endure pain stirs a quiet fierceness I thought died four centuries ago.",
    },
    {
      event: "breakthroughFailed",
      text: "*Shu Yao sets a bowl of cool mountain dew beside your pillow, her pale veil still as calm water.* “Even strong flame gutters once in a harsh draught, {name}. This one will remain by the screen until your breath runs warm again.”",
      thought: "I would guard his sleep for a hundred nights if it kept one shadow from his door.",
    },
    {
      event: "welcomeBack",
      text: "*A soft double-chime of silver bells greets you at the threshold as Shu Yao inclines her head with quiet relief.* “You were away several evenings, Sovereign. The courtyard lanterns kept leaning south towards the road. Most unruly of them.”",
      thought: "Four hundred years of waiting made me dislike empty corridors, especially when they are his.",
    },
    {
      event: "welcomeBack",
      text: "*Warm golden light blooms suddenly in the dark archway as she drifts a pace closer than usual.* “Welcome home, if it please you. This one kept the dust off your inkstone, and counted the nights, though she will not say how many.”",
      thought: "Hearing his footsteps return makes this quiet peak feel truly alive again.",
    },
    {
      event: "guardianWon",
      text: "*Shu Yao bows gracefully beneath a softly glowing spirit lamp, her dry humour glinting through quiet pride.* “A mighty beast laid to rest before dusk, Sovereign. This one heard the valley winds sigh in relief. Most tidy work.”",
      thought: "Even ancient monsters yield before him, yet his hands stay gentle when he reaches for mine.",
    },
    {
      event: "guardianWon",
      text: "*Cool fingertips brush briefly against your knuckles to verify they are unbroken before she steps back smiling.* “No wounds worth a lantern, and a legend defeated cleanly. Come inside out of the chill, {name}; you have earned a quiet evening.”",
      thought: "Every safe return feels like a small wedding vow kept without a single wasted word.",
    },
  ],

  yanluo: [
    {
      event: "breakthroughFailed",
      text: "*Yan Luo sets a small black phial of bitter blood-mending draught beside your mat with calm judicial gravity.* “Sentence deferred, Sect Master, not overturned. Swallow the tonic, keep your ribs still, and appeal the crossing once your pulse steadies.”",
      thought: "Men who survive setbacks cleanly are the only ones worth serving.",
    },
    {
      event: "breakthroughFailed",
      flag: "ms_yanluo_4",
      text: "*The quiet rasp of his whetstone pauses outside your screen as he speaks in an unhurried baritone.* “Every iron blade takes a flaw on the first strike before it holds true. Sleep, brother; I have the courtyard watch till dawn.”",
      thought: "No hypocrite or assassin sets foot near this door while he recovers.",
    },
    {
      event: "welcomeBack",
      text: "*He closes his black ledger with a dry snap as you pass the outer archway.* “Several quiet days without our presiding judge, Sect Master. Welcome back. Even the gate mice started growing bold.”",
      thought: "Good to have a sound mind back at the bench.",
    },
    {
      event: "welcomeBack",
      flag: "ms_yanluo_4",
      text: "*Yan Luo pours a single exact measure of dark abyssal wine onto the terrace rail as you approach.* “Welcome home, brother. No hangings, no treason, only dull peace. Do tell me the outer roads offered better entertainment.”",
      thought: "A court without him feels half-asleep, though I would never call it loneliness aloud.",
    },
    {
      event: "guardianWon",
      text: "*The headsman inclines his head over the freshly inked report, a rare thin smile touching his mouth.* “Verdict delivered on a hunting-ground guardian in single combat. Clean execution, Sect Master. Not a wasted stroke on the record.”",
      thought: "Two centuries of executions never looked half as neat as his final cut.",
    },
    {
      event: "guardianWon",
      flag: "ms_yanluo_4",
      text: "*Yan Luo offers a solemn clasp of forearms beside the gate lantern, eyes glinting with grim approval.* “A great beast weighed and found wanting. Well struck, brother. Pour one cup tonight before we balance tomorrow's ledger.”",
      thought: "Standing counsel for a man of this calibre is the finest post I have held in three centuries.",
    },
  ],

  yemo: [
    {
      event: "breakthroughFailed",
      text: "*A black-lacquered courier case from the Velvet Abyss opens to reveal rare obsidian-lotus balm and her cool, gilded ink.* “A bruised crossing, villain? How terribly inconvenient. Rub this into your meridians before anyone foolish assumes you are vulnerable.”",
      thought: "Twelve centuries taught me to mask concern behind dryness, yet I nearly broke three seals writing that order.",
    },
    {
      event: "breakthroughFailed",
      text: "*Black orchid scent rises from a privately stamped missive delivered straight from her obsidian spire.* “Even an Empress cracked her throne-pillars twice before claiming the Abyss. Heal quietly, {name}, and do not dare let a setback make you dull.”",
      thought: "If any rival domain whispers amusement over his bruised ribs, I shall send them a very polite funeral wreath.",
    },
    {
      event: "welcomeBack",
      text: "*A velvet-lined dispatch arrives by Abyssal raven bearing a single gilded line.* “Our scouts report your mountain lanterns burning once more after days of silence. Welcome back, villain. We were very nearly forced to entertain Ourselves.”",
      thought: "I scored another idle mark on the ivory tablet just waiting for his courier to reach my gate.",
    },
    {
      event: "welcomeBack",
      text: "*An obsidian signet breaks open over a languid, faintly wicked note smelling of dark incense.* “Vanishing for days without warning an Empress is bold even for you, {name}. Come kneel (or sit beside my throne) and explain yourself soon.”",
      thought: "At last the Nine Provinces feels interesting again now that my favourite opponent has returned.",
    },
    {
      event: "guardianWon",
      text: "*A sealed golden letter arrives from the Velvet Abyss accompanied by a crystal decanter of vintage blood-wine.* “Toppling a hunting-ground guardian alone? Deliciously theatrical, villain. Pour a glass tonight and tell me every detail when next you bow in my hall.”",
      thought: "Three plotting dukes went completely pale when my herald read his victory aloud at court.",
    },
    {
      event: "guardianWon",
      text: "*A black-feathered messenger drops a gilded strip brushed with rare, unguarded approval.* “We heard the guardian fell cleanly beneath your hand. Magnificently done, {name}, worthy of an equal who shares my shadow.”",
      thought: "Twelve hundred years of boredom vanished the season I bet on him, and he never stops proving me right.",
    },
  ],

  shenyi: [
    {
      event: "breakthroughFailed",
      text: "*Shen Yi sets a neat bowl of steamed cloud-pear beside your low table, her formal posture softened by earnest concern.* “By the Pavilion's rites, recoil after honest exertion carries zero dishonour, Sect Master. Please rest until your channels knit clean.”",
      thought: "I wished to say much warmer words, yet my voice stayed stiff out of sheer worry.",
    },
    {
      event: "breakthroughFailed",
      text: "*She adjusts her spotless white cuffs and stands sentry just outside the open veranda.* “No petitions will reach your chamber until sunrise, {name}. Even the cleanest blade requires quiet tempering after a hard blow.”",
      thought: "Watching over his rest feels far truer than any ceremony the Tribunal ever demanded.",
    },
    {
      event: "welcomeBack",
      text: "*A crisp Pavilion salute greets you beside the stone cranes as her straight-backed calm breaks into a quick, bright smile.* “Welcome home, Sect Master! The cranes circled the eastern road twice this morning; clearly they knew you were near.”",
      thought: "It was not only the cranes watching the eastern road, though I shall keep that out of the record.",
    },
    {
      event: "welcomeBack",
      text: "*Shen Yi offers a neatly folded courtyard log with faintly pink cheeks.* “Everything remained in proper order during your absence, {name}. This one... is sincerely glad to see you returned unharmed.”",
      thought: "My heart beat much too quickly the instant I recognised his footsteps on the stair.",
    },
    {
      event: "guardianWon",
      text: "*She inclines her head in full ceremonial tribute, eyes shining with unmistakable admiration.* “Facing a hunting-ground guardian squarely and prevailing without tricks: that is true swordsmanship, Sect Master. Well fought!”",
      thought: "Every righteous deed he performs proves my conscience chose the right mountain.",
    },
    {
      event: "guardianWon",
      text: "*Shen Yi steps close enough to straighten your dust-streaked collar before blushing and saluting hastily.* “Forgive the breach of etiquette, {name}! You defeated a fearsome guardian cleanly, and this one was far too proud to keep still.”",
      thought: "Ceremony keeps falling apart around him, and somehow I mind less every day.",
    },
  ],

  qingmo: [
    {
      event: "breakthroughFailed",
      text: "*Qing Mo pours plain hot water beside your elbow and folds her archival sleeves neatly in her lap.* “Strictly speaking, Sect Master, every immortal biography skips three ugly setbacks before the triumphant chapter. Rest. I will omit tonight from the public annals.”",
      thought: "Seeing him pale makes six hundred years of scholarly detachment collapse in half a breath.",
    },
    {
      event: "breakthroughFailed",
      text: "*A slim strip of clean mulberry paper lies next to a warm compress, inked with one small calming lotus.* “Footnote: bruise heals, foundation remains, chronicler stays until your breath settles. No argument permitted.”",
      thought: "Sometimes the truest record needs no ink at all, only quiet company.",
    },
    {
      event: "welcomeBack",
      text: "*Qing Mo dips her brush as you step past the library arch, eyeing you with cool, amused warmth.* “Gone several days without filing an itinerary, Sect Master. Welcome back. The Binding Annals grew dreadfully dull without primary-source trouble.”",
      thought: "Every empty morning reminded me how quickly his presence became my favourite chapter.",
    },
    {
      event: "welcomeBack",
      text: "*She taps an ancient inkstone softly against your desk edge, a tiny genuine smile softening her aristocratic poise.* “Returned whole and dusty. Strictly speaking, I missed our midnight arguments. Come pour tea and tell me everything.”",
      thought: "Admitting I missed him without adding a single footnote feels shockingly bold.",
    },
    {
      event: "guardianWon",
      text: "*A crisp archival slip lands beside your tea tray, fresh ink gleaming black.* “Entered in the Binding Annals without a single elder's permission: the guardian fell in clean combat. Magnificent discipline, {name}.”",
      thought: "Writing honest triumphs instead of Tribunal propaganda still feels like breathing mountain air.",
    },
    {
      event: "guardianWon",
      text: "*Qing Mo catches your wrist lightly to ink a tiny triumphant lotus right above your cuff.* “An annotation for felling an apex beast without losing your manners. Come argue with me tonight, Sect Master; victory suits you.”",
      thought: "Six centuries of parchment never held a figure half as vivid as the man standing in front of me.",
    },
  ],

  lingxiao: [
    {
      event: "breakthroughFailed",
      text: "*Ling Xiao stands straight beside the threshold offering a plain flask of cool spring water and steady martial calm.* “Report: setback sustained, foundation unbroken. Stand down until first light, Sect Master. The cloud-watch is covered.”",
      thought: "True commanders are measured by how calmly they regroup after a hard blow.",
    },
    {
      event: "breakthroughFailed",
      flag: "ms_lingxiao_4",
      text: "*He sets a single white Go stone beside your lamp with understated, loyal warmth.* “Lost positions happen on every board, brother. Rest your ribs tonight; we retake the initiative tomorrow.”",
      thought: "I watched good men break under Tribunal pressure, yet this man only grows steadier.",
    },
    {
      event: "welcomeBack",
      flag: "ms_lingxiao_4",
      text: "*Ling Xiao breaks parade rest to clap your shoulder firmly as you cross the courtyard arch.* “Welcome back, brother. Outer wards held tight, morning drills stayed sharp, and the Go board has been waiting.”",
      thought: "A fortress runs cleanly under good officers, yet its heart returns only when its lord walks in.",
    },
    {
      event: "welcomeBack",
      text: "*He pours two neat cups of strong mountain tea on the stone bench as dusk settles.* “Gone several days, Sect Master. Good to have steady command back on the ridge. Care for a rematch before supper?”",
      thought: "However many games I lose to him, I look forward to the next.",
    },
    {
      event: "guardianWon",
      text: "*Ling Xiao snaps a crisp cloud-legion salute, his cool military composure cracking into unmistakable pride.* “Target neutralised with zero casualties, Sect Master. A guardian duel won that cleanly steadies the whole province.”",
      thought: "For two hundred years I searched for a commander worthy of that salute, and here he stands.",
    },
    {
      event: "guardianWon",
      flag: "ms_lingxiao_4",
      text: "*Eyeing the clean edge of your blade, Ling Xiao nods with dry, soldierly humour.* “Adequate field work, brother. If you ever tire of leading a sect, half the Upper Legions would march behind that strike.”",
      thought: "Honour without hypocrisy is rare as dragon-jade, and tonight Cloudpeak shone with it.",
    },
  ],

  moqing: [
    {
      event: "breakthroughFailed",
      text: "*Mo Qing taps a slow, gentle two-beat rhythm on the wooden rail outside your room, smiling warmly beneath his blindfold.* “Even bright stars dim behind passing mist, young master. Breathe slow and drink warm water; the sky is in no hurry tonight.”",
      thought: "He pushes past every boundary heaven drew, so an occasional jolt is only proof he is moving.",
    },
    {
      event: "breakthroughFailed",
      flag: "ms_moqing_4",
      text: "*A steaming clay pot of chamomile-and-ginger blend sits waiting beside his crooked, cheerful note.* “It was written that setbacks sour great men; clearly you missed that footnote, brother. Sleep well and wake sharper.”",
      thought: "Seven centuries taught me which flames burn out and which ones merely catch their breath.",
    },
    {
      event: "welcomeBack",
      text: "*He turns his blindfolded face unerringly towards your footsteps before you even clear the stone steps.* “Ah, the nameless star drifts back above Cloudpeak at last. Welcome home, young master. My Go stones grew dreadfully bored.”",
      thought: "The night sky always looks far more amusing when he is sitting right beneath it.",
    },
    {
      event: "welcomeBack",
      flag: "ms_moqing_4",
      text: "*Two cheerful finger-taps sound against a freshly warmed tea tray as Mo Qing chuckles softly.* “Slow rhythm tonight, brother: good news on the terrace. Come sit at the hour of the rat and tell an old oracle where you wandered.”",
      thought: "Even blind, I could tell the mountain relaxed the moment his coat brushed the gate.",
    },
    {
      event: "guardianWon",
      text: "*Mo Qing raises his clay teacup towards the starlit ridge with wry, delighted mischief.* “The astrolabe insisted that guardian would hold its valley another century, young master. Splendidly disobedient duel. Drink up!”",
      thought: "Nothing delights a recovering fatalist quite like watching prophecy get trounced before dinner.",
    },
    {
      event: "guardianWon",
      flag: "ms_moqing_4",
      text: "*A neat bundle of roasted chestnuts accompanies his crooked, blind-written congratulations.* “Felt the great beast's star blink out cleanly from the observatory, brother. Eleven breaths of thunder, followed by peace. Well fought indeed.”",
      thought: "Standing sworn beneath his banner remains the brightest turn in my seven hundred years.",
    },
  ],

  huaqing: [
    {
      event: "breakthroughFailed",
      text: "*A cloud-courier delivers a plain cedar box of celestial restorative nectar alongside her crisp, economical ink.* “A bruised crossing is poor theatre, villain. Drink the nectar, dismiss your courtiers, and resume climbing once your channels cease complaining.”",
      thought: "Three millennia on the Cloud Throne, and somehow one setback of his irritates me more than a rebellious province.",
    },
    {
      event: "breakthroughFailed",
      text: "*A gold-rimmed personal slip flutters down from an Upper Heavens crane, dryly composed yet unmistakable in its care.* “Even the highest pillars settle before bearing full weight, {name}. Rest without false modesty; I prefer my equals wholly intact.”",
      thought: "Let the Tribunal preen if rumours reach them; they have no idea how fast he recovers.",
    },
    {
      event: "welcomeBack",
      text: "*An Upper Heavens envoy bows crisply, presenting an ivory scroll stamped with her private cloud-seal.* “Several quiet days below the mist, and suddenly your mountain stirs again. Welcome back, villain. My tea set grows tired of pouring for sycophants.”",
      thought: "I would never call it missing him, merely noting a marked decline in conversational standards while he was gone.",
    },
    {
      event: "welcomeBack",
      text: "*A single golden feather tucks a concise dispatch onto your study desk.* “You returned intact after wandering off the map. Marginally courteous. Visit the Cloud Palace soon so I may confirm your manners survived the road.”",
      thought: "The Cloud Throne feels considerably less cold whenever his letters resume arriving.",
    },
    {
      event: "guardianWon",
      text: "*A celestial dispatch sealed in burnished gold arrives before sunset bearing her razor-sharp wit.* “Word of your guardian duel reached my hall before the second bell, villain. Clean, economical, and deeply irritating to the Tribunal's old guard. My highest compliments.”",
      thought: "Three thousand years of waiting for an equal, and he casually breaks ancient beasts on an afternoon outing.",
    },
    {
      event: "guardianWon",
      text: "*An envoy delivers a plain clay vessel of imperial nectar with one succinct line brushed on the wrapper.* “Adequate. In fact, rather magnificent. Come to my private pavilion when your ridge settles, {name}; we shall toast the fallen titan properly.”",
      thought: "If the court saw the smile I wore reading that victory scroll, half the ministers would faint.",
    },
  ],

  xinglan: [
    {
      event: "breakthroughFailed",
      text: "*A silver star-slip arrives from Starfall Court, tiny neat marginalia crowding the edge.* “A failed crossing is merely an unedited draft, villain. Breathe through the sting; the next page always reads cleaner after a sharp revision.”",
      thought: "My pulse jumped when the constellation flickered, and for once I hated reading the sky from so far away.",
    },
    {
      event: "breakthroughFailed",
      text: "*A starlight sending-talisman chimes softly above your pillow, carrying her cool, unexpectedly gentle cadence.* “Do not glare at the ceiling, {name}. Even Heaven's own chronicles stumble before a breakthrough. Mend well and surprise me next time.”",
      thought: "Five hundred years of reading everyone else's endings, yet his bruises still make me wish I could reach through the parchment.",
    },
    {
      event: "welcomeBack",
      needs: ["moqing"], text: "*An uncatalogued sliver of pale meteor glass arrives by silver courier bird alongside her sardonic hand.* “Days of blank margin without a single line from Cloudpeak. Welcome back, villain. Do try to keep your story on schedule.”",
      thought: "Mo Qing caught me staring south from the observatory twice yesterday and laughed like an old owl.",
    },
    {
      event: "welcomeBack",
      text: "*Silver dust shakes loose from a neatly folded Starfall letter resting beside your inkstone.* “At last the blank days end and Cloudpeak wakes again. Come visit my terrace soon, {name}; I have run out of predictable conversations.”",
      thought: "Every return of his feels like discovering a secret chapter nobody else is allowed to read.",
    },
    {
      event: "guardianWon",
      text: "*A star-paper note arrives almost on the heels of your victory, ink pressed bright with startled glee.* “Three footnotes predicted that guardian would outlive this dynasty, and you crossed all three out before supper! Magnificent editing, villain.”",
      thought: "Watching him tear up predetermined fights never stops making my heart leap.",
    },
    {
      event: "guardianWon",
      text: "*A silver courier seals a crisp astronomy chart showing the guardian's dim star struck cleanly through.* “Unforeseen, decisive, and thoroughly thrilling, {name}. Come gloat beneath my star-dome soon; I promise not to cut you off mid-sentence.”",
      thought: "No hero in five centuries ever rewrote a battle the way he just did.",
    },
  ],

  chiyue: [
    {
      event: "breakthroughFailed",
      text: "*A crimson-waxed dispatch arrives by trembling Abyssal courier carrying an ancient tonic gourd and her bone-dry amusement.* “Took a nasty kick from heaven's door, boy? Hah! I coughed blood for a week the first time I tried tearing the sky. Drink this and quit sulking.”",
      thought: "Seeing him stumble reminds me of the old days, and it also makes me want to roast whichever cloud pushed back.",
    },
    {
      event: "breakthroughFailed",
      text: "*A warm scarlet sending-seal flares over your desk, radiating decadent, unhurried steadiness.* “A bruised meridian is just proof you're pushing real weight, {name}. Rest tonight; an old rebel hates waiting on half-healed rivals.”",
      thought: "Thirty thousand years of outliving empires, yet I still catch myself checking his star whenever the rim shudders.",
    },
    {
      event: "welcomeBack",
      needs: ["chilian"], text: "*A scorching crimson ribbon binds a small lacquer jar of forbidden vintage delivered to your gate.* “Vanished for days without telling the one woman who actually remembers your old mischief, boy? Welcome home. Bring your cup north before I drink the cellar dry.”",
      thought: "Even Chi Lian noticed my temper grew sharper while his mountain went silent.",
    },
    {
      event: "welcomeBack",
      text: "*A dark-feathered Abyss raven drops a bold cinnabar note straight onto your sill.* “There you are again, waking the ridge after days of dull silence. Good. Stay put long enough for me to call your bluff properly, {name}.”",
      thought: "Silence lasted millennia before he came back, and somehow a few missing days now feel twice as long.",
    },
    {
      event: "guardianWon",
      text: "*A crimson-sealed scroll arrives smelling of blood-moon ash and delighted laughter.* “Broke a territory guardian in one clean bout, boy? Hah! That's the old fangs showing through! Come up to the Abyss rim and boast over wine while it's still fresh.”",
      thought: "Three Immortal Monarchs used to sweat over lesser beasts, and he makes it look like morning exercise.",
    },
    {
      event: "guardianWon",
      text: "*A demon messenger bows low offering an ancient red lacquer cup wrapped in her sweeping, decadent script.* “Every hound on the Abyss edge went quiet when that titan dropped, {name}. Splendidly ruthless. My scarlet throne expects a full recounting tonight.”",
      thought: "Watching him reclaim his old dominance warms thirty thousand years of spite into pure delight.",
    },
  ],
};
