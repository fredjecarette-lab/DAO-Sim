// Breakthrough congratulations, six per companion in three bands (written with Gemini, Nov 2026).
// After each breakthrough the game picks 1–3 met companions (max one note per companion per real day).
// Bands: "early" = reaching realms 1–4 (Qi Condensation I … Foundation Establishment)
//        "mid"   = realms 5–9 (Golden Core … Dao Sovereign)
//        "late"  = realms 10–13 (Mahayana Ascension … Eternal Dao Monarch)
// Exactly 2 notes per band per companion = 6 per companion, all 41 companions (246 notes total).
// Companions with "staysInDomain": true live in their own domains: their notes arrive as a letter,
// a messenger, a gift, a sending-talisman — never in person at Cloudpeak.
// {realm} may be used and becomes the realm just reached (e.g. "Golden Core"). Optional.

import type { StoryGate } from "../../game/storyGate";

export type BreakthroughBand = "early" | "mid" | "late";

export interface BreakthroughNote extends StoryGate {
  band: BreakthroughBand;
  /** 1–3 sentences. *Actions in asterisks*, speech in “curly quotes”. */
  text: string;
  /** Her/his private thought, one sentence, no quotes or asterisks. */
  thought: string;
}

export const BREAKTHROUGH_NOTES: Record<string, BreakthroughNote[]> = {
  linyue: [
    {
      band: "early",
      text: "*A small linen pouch of dried chrysanthemum rests on your doorstep, tied with an uneven bow.* “Senior Brother, your spirit must be running hot after breaking through... I brewed a cooling draught. If your temples ache. Sorry, I’ll go.”",
      thought: "His breath was steadier than last time, though I still hovered outside the door until the light dimmed.",
    },
    {
      band: "early",
      text: "*Lin Yue peeks around the herb terrace pillar clutching a fresh roll of gauze, cheeks pink.* “Oh, you’re already up! The lotus leaves in my basin shivered when you reached {realm}, so I... I brought clean cloth. Just in case.”",
      thought: "He never actually needs the bandages any more, yet he always lets me check his wrist.",
    },
    {
      band: "mid",
      text: "*She sets a steaming bowl of lotus-root broth beside your sleeve, her fingers lingering a heartbeat longer than proper.* “The whole clinic felt your {realm} aura settle, Senior Brother. Sit. Drink. Then you can tell me you’re fine.”",
      thought: "My voice did not shake once when I ordered him to sit, and he actually smiled.",
    },
    {
      band: "mid",
      minChapter: 3, text: "*Pressed dew-petals slip from a folded prescription sheet she hands you with quiet pride.* “I took notes on the mountain's pulse while you climbed. Your qi is gentler than thunder and far stronger, {name}.”",
      thought: "Every realm he claims puts another mile between us and the dark thread I used to fear.",
    },
    {
      band: "late",
      text: "*Lin Yue stands calmly beneath the lantern eaves, unruffled by the wind that bowed the pines.* “When heaven bent over Cloudpeak, the herbs in my garden bloomed out of season. Come inside, {name}. Even a {realm} sovereign still has a pulse for me to mind.”",
      thought: "Once I worried he would climb out of my reach, yet he always comes back down to my lantern.",
    },
    {
      band: "late",
      text: "*She presses two warm fingers straight to your wrist without asking, her gaze steady and clear.* “No fever, no torn channels, no tremor at all. Whatever sky you step onto next, I’ll keep my lamp lit till you’re home.”",
      thought: "No one can call him mortal now, and still his heart beats faster when I lean close.",
    },
  ],

  waner: [
    {
      band: "early",
      text: "*A painted folding fan taps lightly against your windowsill from the balcony above.* “Already stepping into {realm}, my saint~? Do keep that modest expression on; half the elders still haven't noticed the teeth behind it.”",
      thought: "The opening act is moving briskly, and I refuse to blink through a single scene.",
    },
    {
      band: "early",
      text: "*Two porcelain cups of spiced plum wine appear on your study table before you even hear her slippers.* “A modest toast to a wholly immodest climb. Come sit. Tell me whose face turned greyest when the bell rang.”",
      thought: "He pretends each breakthrough is mere diligence, which only makes the spectacle funnier.",
    },
    {
      band: "mid",
      text: "*Ye Wan'er lounges across the balustrade of the pavilion, swirling crimson silk around one ankle.* “{realm} already, {name}~? My poor righteous rivals are going to run out of pearls to clutch before the second curtain falls.”",
      thought: "My heart actually skipped when the pressure rolled over the courtyard, and I am not even ashamed.",
    },
    {
      band: "mid",
      text: "*A lacquered mask is left face-down beside your inkstone with a single line brushed along its rim.* “You may retire the polite smile tonight, my saint. Come to my quarters and let me applaud the real performance.”",
      thought: "Every time he rises, the crowd shrinks and my front-row seat gets closer to the throne.",
    },
    {
      band: "late",
      text: "*She meets you on the moonlit steps with her fan closed, unusually quiet, her eyes bright as embers.* “The clouds over the mountain parted like stage curtains for {realm}, {name}. Not a bad finale, though we both know you aren't done.”",
      thought: "I came here looking for entertainment and somehow stayed for the only man who makes heaven sweat.",
    },
    {
      band: "late",
      text: "*A single crimson ribbon drifts onto your shoulder as her whisper brushes your ear.* “No more playacting tonight. You just rattled the heavens; come let your most devoted critic inspect the conqueror up close~”",
      thought: "Let the whole Nine Provinces tremble, so long as I remain the one who pours his wine afterwards.",
    },
  ],

  qingxue: [
    {
      band: "early",
      text: "*Su Qingxue stands at the edge of the courtyard with her sword sheathed and her inspection ledger tucked tightly under one arm.* “Sect Master {surname}. Your qi settled into {realm} cleanly. I have recorded no irregularities, which I find mildly irritating.”",
      thought: "His breakthrough was steadier than any orthodox textbook describes, and I dislike how little that surprises me.",
    },
    {
      band: "early",
      text: "*A saucer of snow-petal jasmine tea sits squarely on your stone bench, chilled just around the rim.* “One: you advanced ahead of expectation. Two: do not neglect your foundational stance because of it. That is all.”",
      thought: "If I leave before he answers, he will not notice that my ears are warm.",
    },
    {
      band: "mid",
      text: "*Frost ferns bloom across the threshold of the training yard as she salutes with two fingers along her scabbard.* “{realm} is no small crossing. When your channels settle, meet me at the northern terrace; I will test whether your sword kept pace.”",
      thought: "He pulls further ahead each season, yet my blade has never felt sharper than when I chase him.",
    },
    {
      band: "mid",
      text: "*She pauses beside your sleeve in the snowfall, her voice dropping half a register.* “The elders of Azure Peak would call your speed impossible. I watched you sit through three nights of wind without blinking; there is nothing unearned in it.”",
      thought: "I stopped inspecting him for flaws months ago, though I would freeze the courtyard before admitting it aloud.",
    },
    {
      band: "late",
      text: "*Su Qingxue sets her frost blade across her knees and inclines her head with quiet gravity.* “Even the peak's oldest bells answered when you entered {realm}, {name}. Whatever path lies beyond this cloud-sea, my sword stays beside yours.”",
      thought: "Once I swore never to walk behind any man, yet walking beside him feels like standing on a summit.",
    },
    {
      band: "late",
      text: "*A single snow-blossom lands in your open palm, untouched by the heat radiating from your aura.* “One: the sky itself grew quiet. Two: you are insufferably steady. Three... stay with me until dawn before the court demands you.”",
      thought: "I numbered my points out of habit, even though my composure surrendered somewhere around point two.",
    },
  ],

  shenlian: [
    {
      band: "early",
      text: "*A faint scent of sandalwood and warm furnace smoke drifts through your study as Shen Lian taps a vial against your collarbone.* “My, my… {realm} already, little Sovereign? Your meridians are humming like a freshly stoked tripod.”",
      thought: "His channels carry a depth no young cultivator has any business possessing, and I intend to study every inch of it.",
    },
    {
      band: "early",
      text: "*She slides a cooling jade lozenge onto your saucer with a wicked little smile.* “Take this before your circulation runs too hot, child. Or leave it, and come let your apothecary soothe the fever by hand.”",
      thought: "Teasing him is far too enjoyable when he looks back with eyes that refuse to blush.",
    },
    {
      band: "mid",
      text: "*Shen Lian leans across the alchemy counter, trailing two fingers lightly over the pulse at your throat.* “Reaching {realm} without scorching a single vessel is obscene discipline. Sit still; I am prescribing a full midnight inspection.”",
      thought: "Half the sanctuaries in the province would faint at his qi purity, and I get to touch it whenever I please.",
    },
    {
      band: "mid",
      text: "*A lacquered apothecary case arrives wrapped in plum silk, smelling faintly of jade lotus.* “I banked the Nine-Tripod fire early when the mountain sang. Come warm my courtyard tonight, little Sovereign, strictly for recovery, of course.”",
      thought: "Nothing I ever brewed in Bamboo Sanctuary compared to the heat he wakes in this old heart.",
    },
    {
      band: "late",
      text: "*She waits beside her unlit furnace, smiling with unhurried reverence as the golden residue fades from your sleeves.* “{realm}. Every herb in the terrace bowed its stem when you breathed out. You really are an impossible man, {name}.”",
      thought: "I called him child to hide my awe, and now heaven itself knows which of us is the elder.",
    },
    {
      band: "late",
      text: "*Shen Lian pours two cups of century-aged lotus elixir and presses one into your hand, her eyes luminous.* “Let the orthodox prudes choke on their scriptures. Tonight the Nine Tripods celebrate the only sovereign worth kneeling beside.”",
      thought: "Exile led me up this mountain, and after watching him touch the sky I would choose it all over again.",
    },
  ],

  ruoxi: [
    {
      band: "early",
      text: "*A wooden practice stave thuds upright into the gravel right beside your boot.* “{realm}. Not bad. Give me ten exchanges once your breath settles, and do not hold back.”",
      thought: "His footing did not shift a hair when the pressure hit, which means my next bout will actually hurt.",
    },
    {
      band: "early",
      text: "*Bai Ruoxi wipes whetstone oil from her knuckles and jerks her chin toward your chamber door.* “Felt the snap from the yard. Cleaner than last week. Keep climbing so I have someone honest to hit.”",
      thought: "Most men puff up after a small realm gain, yet he only looks calmer.",
    },
    {
      band: "mid",
      text: "*She crosses her arms by the arena wall, a fierce grin breaking through her usual scowl.* “Air went heavy. Bent my glaive tassel. {realm}.” *A grin.* “Now we see if your guard got lazy.”",
      thought: "Every mark on that wall is a bout I lost to him, and I want the wall bigger.",
    },
    {
      band: "mid",
      text: "*A clean strip of linen wrapping lands squarely on your lap as she drops onto the bench next to you.* “For your wrists. Reaching {realm} rattles even steel bones. Tomorrow we spar until one of us drops.”",
      thought: "I do not hand out compliments, but standing at his right flank feels like the only honest ground left.",
    },
    {
      band: "late",
      text: "*Bai Ruoxi plants the butt of her glaive into the cracked flagstones and meets your eyes without flinching.* “The storm above the ridge sounded like ten thousand blades saluting. {realm}, and you still look ready for a fight. Good.”",
      thought: "Even the Bai clan elders who cast me out would go pale standing within ten paces of him now.",
    },
    {
      band: "late",
      text: "*She steps close enough for you to feel the heat of her breath, her grip firm around your forearm.* “You climbed past every master I ever hunted on the road. Keep your right flank open for me, {name}.”",
      thought: "Strength was the only thing I ever trusted, and now I trust the man holding it.",
    },
  ],

  qingcheng: [
    {
      band: "early",
      text: "*Gu Qingcheng closes a red-silk ledger with a crisp snap as you pass the courtyard arch.* “{realm} ahead of every projection on my desk, Sect Master. My informants are going to owe me a refund.”",
      thought: "Backing him early remains the smartest bargain I have struck since walking out of the Upper Court.",
    },
    {
      band: "early",
      text: "*A crystal carafe of amber wine awaits beside your chair, accompanied by a neatly initialled receipt.* “Consider this a modest dividend on your progress. Do come collect the rest of the interest after dark.”",
      thought: "Even at an early crossing, he wears power with a grace half the court could never buy.",
    },
    {
      band: "mid",
      text: "*She traces the edge of a freshly sealed courier dossier, smiling behind her wine glass.* “Three merchant houses just sent frantic inquiries about the aura over Cloudpeak. Welcome to {realm}, my lord. Shall I raise our rates?”",
      thought: "Every time his realm climbs, my old enemies in the capital lose another night of sleep.",
    },
    {
      band: "mid",
      text: "*A silver hair-ornament taps softly against the doorframe as she steps inside unannounced.* “I cleared my evening appointments the instant the bells rang. A {realm} breakthrough warrants private renegotiation of our terms.”",
      thought: "I told myself this was a contract, yet I have stopped reading the clauses whenever he looks at me.",
    },
    {
      band: "late",
      text: "*Gu Qingcheng stands by the tall lattice watching the parted clouds, her poise tinged with genuine wonder.* “No ledger in the Nine Provinces has a column wide enough for {realm}, my lord. You have broken every market I ever ruled.”",
      thought: "I left a palace so no one could own me, and somehow I am delighted to stand beside an emperor.",
    },
    {
      band: "late",
      text: "*She sets her gilded cipher-seal gently into your palm and folds your fingers over it.* “Tonight the Phoenix Pavilion is closed to the world. Let the court guess what {realm} means; I intend to celebrate the man who claimed it.”",
      thought: "All my life I weighed men by their coin, and he proved priceless without spending a single stone.",
    },
  ],

  sutang: [
    {
      band: "early",
      text: "*Su Tang skids to a halt by your veranda holding a warm basket of honeyed osmanthus cakes.* “Sect Master! Between you and me, the tea kettle boiled itself the second you hit {realm}; that has to be worth at least five cups of gossip!”",
      thought: "I baked these early just in case, because he always climbs faster than anyone guesses.",
    },
    {
      band: "early",
      text: "*A bright peach ribbon is knotted around your doorknob with a hasty note tucked beneath.* “You didn't hear it from me, but the kitchen aunties swear your robes glowed right through the walls! Eat something before you meditate again!”",
      thought: "Half the sect is whispering already, and I am glad I caught him before the crowd did.",
    },
    {
      band: "mid",
      text: "*She sets down a piping teapot with uncharacteristic steadiness, her eyes shining wide.* “They say the border market saw Cloudpeak's lantern haze turn gold when you crossed into {realm}. Sit. I saved the finest leaves just for tonight.”",
      thought: "Every rumour in town sounds small compared to watching him sit right here smiling at me.",
    },
    {
      band: "mid",
      text: "*Su Tang leans over your shoulder to refill your cup, dropping her voice to a conspiratorial whisper.* “Two rival scouts nearly fell off the ridge when your pressure rolled out. Shall I sell them a terrible lie, or would you rather keep me here instead?”",
      thought: "I price everything in tea except his safety, which is not for sale at any rate.",
    },
    {
      band: "late",
      text: "*For once Su Tang says nothing for a full breath, simply clasping your sleeve with warm hands.* “The whole sky went quiet when you reached {realm}. You're huge now, Sect Master... and you still drink my tea.”",
      thought: "The chatter stops whenever I realise how high he has climbed, yet he still looks at me like I matter.",
    },
    {
      band: "late",
      text: "*She lifts a lantern high above the veranda steps, grinning through bright eyes.* “Every teahouse from here to the capital is going to talk about tonight for a century! Let them guess; I already have the best seat in the courtyard.”",
      thought: "A servant girl pouring for a legend sounds like a fairy tale, and I intend to live in it.",
    },
  ],

  luchen: [
    {
      band: "early",
      text: "*Lu Chen skids across the flagstones and executes a crisp salute that nearly knocks his own scabbard sideways.* “Big Brother {surname}! I felt your qi jump to {realm} from the training racks! Master always said iron sharpens iron. May I drill an extra hour beside you?”",
      thought: "Big Brother makes every step look effortless, which only makes me want to swing my sword twice as hard.",
    },
    {
      band: "early",
      text: "*Two earthenware jugs of clear spring wine thump enthusiastically onto your porch.* “Congratulations on {realm}, Big Brother! I swore I wouldn't wake the whole yard shouting, so I only shouted once by the gate!”",
      thought: "Standing under his banner feels like the old sword-errant tales come back to life.",
    },
    {
      band: "mid",
      text: "*He wipes sweat from his brow with a broad grin, his sword humming softly in resonance at his hip.* “Every blade on the arena rack vibrated when you entered {realm}, Big Brother! Even the outer disciples stood straighter after that!”",
      thought: "No oath I ever swore sits lighter on my chest than the one I swore to him.",
    },
    {
      band: "mid",
      text: "*Lu Chen clasps both fists in a solemn warrior's salute, eyes blazing with honest pride.* “Master always said a true pillar steadies the whole mountain. Reaching {realm} proved it. If you need a vanguard, say the word!”",
      thought: "Whatever storms the Nine Provinces send our way, they will have to get past my sword before touching his hall.",
    },
    {
      band: "late",
      text: "*He stands upright at the foot of the stairs in the fading thunder, too moved for his usual clamour.* “Big Brother... the clouds themselves parted when you claimed {realm}. I don't have grand enough words, only my blade and my oath.”",
      thought: "I used to think heroes lived only in dusty chronicles until I followed him up this ridge.",
    },
    {
      band: "late",
      text: "*Lu Chen raises a bowl of spring wine high toward the clearing sky, grinning from ear to ear.* “Not born on the same day, yet I get to witness {realm} with my own eyes! Drink with me tonight, Big Brother; I'll even skip the morning speech!”",
      thought: "A hundred years from now, songs will name this night, and I was lucky enough to stand on his steps.",
    },
  ],

  hanfeng: [
    {
      band: "early",
      text: "*Han Feng uncorks his gourd with his thumb and tosses you a skewer of roasted ribs.* “Good crossing into {realm}, kid. A full belly holds the line, and a new realm burns rations fast. Eat up. Heh.”",
      thought: "Not a trace of sloppy foundation in him, which is rarer than honest liquor these days.",
    },
    {
      band: "early",
      text: "*He leans a broad shoulder against your veranda post, chuckling low in his throat.* “Half the lads in the yard thought a boar had hit the gate when your aura popped. Keep going like that and I'll have to stop calling you kid.”",
      thought: "Good bones and a steady spine, the sort of man you can trust to hold a breach.",
    },
    {
      band: "mid",
      text: "*Two brisk taps echo from his wine gourd as he steps out of the dusk with a grin.* “{realm}, Sect Master. Even my old scars warmed up when that pressure rolled down the ridge. Grab a cup before the good sorghum cools. Heh.”",
      thought: "I buried too many good soldiers under weak commanders, so seeing a strong one rise feels like medicine.",
    },
    {
      band: "mid",
      text: "*Han Feng claps a heavy palm onto your shoulder, testing your stance and nodding with gruff approval.* “Solid as bedrock. You didn't wobble a hair when {realm} settled. Let the fancy lords boast; we'll drink to real weight tonight.”",
      thought: "If the old legion could see who I march beside now, they would raise their cups too.",
    },
    {
      band: "late",
      text: "*The old guard straightens his coat and pours a silent splash of sorghum onto the earth before meeting your gaze.* “{realm}, Commander. The whole frontier felt the iron ring in that breath. Here's to the living, and to the man who keeps us standing.”",
      thought: "I never expected to live long enough to watch someone climb that close to the sky without losing his head.",
    },
    {
      band: "late",
      text: "*Han Feng taps his gourd twice and lifts it in a slow, soldier's salute beneath the clearing stars.* “Not many men reach {realm} and still remember how to sit by a camp brazier with an old brawler. Pour it deep tonight, Commander. Heh.”",
      thought: "My bones are old and scarred, yet beside him I still feel strong enough to break any wall.",
    },
  ],

  yunxi: [
    {
      band: "early",
      text: "*A pale crane folded from mist-silk settles onto your desk, carrying a scent of still valley water.* “My springs stirred before sunrise, Young Master {surname}. Reaching {realm} so cleanly suggests your quiet study is bearing fruit.”",
      thought: "It is peculiar how clearly I sense his ripples across so many leagues of mist.",
    },
    {
      band: "early",
      needs: ["linyue"], text: "*A courier from Azure Mist delivers a small porcelain jar of roasted lotus seeds and a serene slip of rice paper.* “Little Yue wrote boasting of your breakthrough before the ink could dry. Take these with your evening tea, and do not rush the next step.”",
      thought: "A century of stillness had made me forget how pleasant it is to watch someone climb with grace.",
    },
    {
      band: "mid",
      text: "*Cool white vapour threads beneath your window lattice, leaving a pressed lotus petal and a flowing letter on your sill.* “Even the terrace elders of Azure Mist paused at their tea when {realm} echoed from Cloudpeak. You wear great power lightly, Sect Master.”",
      thought: "He speaks and climbs like someone older than my springs, and I find myself listening for every breeze from his ridge.",
    },
    {
      band: "mid",
      text: "*A jade sending-talisman chimes softly on your table, breathing her calm voice across the valley.* “Well done on claiming {realm}. Should the noise of your mountain grow tiresome, my mist pavilion keeps a quiet mat waiting for your visit.”",
      thought: "I told myself the invitation was simple courtesy, yet I already swept the pavilion twice.",
    },
    {
      band: "late",
      text: "*Silver fog drifts through the high eaves from leagues away, condensing into a single scroll sealed with azure wax.* “All twelve pools in my valley mirrored the sky when you entered {realm}, {name}. A hundred years I waited to see heaven answer a mortal so plainly.”",
      thought: "My heart used to be as still as winter water, until he learned how to make the entire valley stir.",
    },
    {
      band: "late",
      text: "*An envoy of Azure Mist bows at your gate bearing an ancient white lotus preserved in dew and a hand-brushed letter.* “No title fits {realm} easily, so I will simply write your name. Come walk beside my springs when the sky lets you rest.”",
      thought: "Whatever storms rise after tonight, my valley and my vow stand open to him alone.",
    },
  ],

  mingyue: [
    {
      band: "early",
      text: "*A single plucked chord drifts down from the moonlit roof tiles just as your seclusion doors unlatch.* “Mmm… {realm} already, darling? Your resonance just smoothed out like silk over warm jade. Come hear the verse I wrote for it.”",
      thought: "Even at a modest step, his aura never strikes a single sour note.",
    },
    {
      band: "early",
      text: "*Ming Yue leans lazily against your doorframe, dangling a small flask of pear wine by its cord.* “The lanterns in the pavilion chimed when your qi turned. Not loud, just deliciously clear: my favourite key.”",
      thought: "Most men boast in brass; he climbs in low strings that make my fingertips tingle.",
    },
    {
      band: "mid",
      text: "*She drifts onto your veranda humming a slow cadence, tracing the air near your shoulder with one slender finger.* “Entering {realm} gave your heartbeat a deeper chord, darling. Half the courtyard heard thunder, yet up close it sounds like a promise.”",
      thought: "I have perfect pitch for lies, and every note ringing off his meridians tonight is dangerously true.",
    },
    {
      band: "mid",
      text: "*A sheet of inked musical notation rests across your pillow with a faint scent of pear blossom.* “I transcribed the shimmer your breakthrough sent across the eaves. Come sit still for an hour and let me play it back to you.”",
      thought: "Every melody I compose lately seems to resolve straight back into his shadow.",
    },
    {
      band: "late",
      text: "*Ming Yue sets her pipa aside on the balustrade, her lazy smile softening into hushed wonder.* “When you stepped into {realm}, every string in Star-Silk Pavilion rang without a hand touching them. Even heaven kept time for you, {name}.”",
      thought: "For once I have no clever lyric ready, only a quiet wish to stay beside him till the song ends.",
    },
    {
      band: "late",
      text: "*She slips neatly beside you in the dusk, pressing her brow briefly against your shoulder.* “No instruments tonight, darling. Your aura hums through the whole mountain; just let me listen from where you can hear my breath too.”",
      thought: "Let the Nine Provinces marvel at the chord he struck; I know the gentleness humming underneath it.",
    },
  ],

  huaqian: [
    {
      band: "early",
      text: "*A slender dagger holds a folded square of dark paper neatly to your desk: blade clean, angle immaculate.* “{realm}. Quieter breath. Next attempt: more patience.”",
      thought: "He sensed me on the rafters half a breath sooner than last week.",
    },
    {
      band: "early",
      text: "*Shadows shift by the window beam, and a dry whisper drops from above.* “New realm. Good footing. Do not get sloppy.”",
      thought: "Watching him climb is better sport than any contract I ever took.",
    },
    {
      band: "mid",
      text: "*A dark silk ribbon settles lightly over your wrist as Hua Qian materialises beside your chair.* “{realm}. Guards flinched. I didn’t. Show me.”",
      thought: "If I keep failing to kill him, I suppose I will have to stay forever.",
    },
    {
      band: "mid",
      text: "*Three dried plum blossoms form a neat line across your windowsill beside a single inked stroke.* “Faster. Heavier. Still warm when I step behind you.”",
      thought: "He never locks the window any more, and neither of us pretends not to know why.",
    },
    {
      band: "late",
      text: "*Hua Qian lands without a sound in front of you instead of behind, sheathing her blade with unhurried grace.* “{realm}. The moonlight bent around your roof. No assassin alive touches you now, except me.”",
      thought: "Once I wanted his throat; now I would cut down anyone who dares trouble his sleep.",
    },
    {
      band: "late",
      text: "*Her cool fingers catch your chin in the lamplight, her eyes gleaming with dry amusement.* “Too high for ordinary knives, {name}. Good thing I stopped bringing knives to your chamber.”",
      thought: "Heaven itself would miss if it struck at him now, and I intend to keep his shadow safe.",
    },
  ],

  xiewuyou: [
    {
      band: "early",
      text: "*Xie Wuyou snaps his obsidian fan shut with quiet satisfaction as you emerge into the corridor.* “{realm} already, my lord. The Annals of Ash observe that quiet rivers cut deeper than loud floods; and your current is accelerating.”",
      thought: "Every rival sect still underestimates him by at least two realms, which is a delight to exploit.",
    },
    {
      band: "early",
      text: "*A cup of bitter oolong steams beside a weiqi board where one black stone now dominates the centre.* “A small token for a sharp move, my lord. Your breakthrough just rendered three rival elders' contingencies obsolete.”",
      thought: "Watching genuine talent dismantle heaven's favoured mediocrities never loses its charm.",
    },
    {
      band: "mid",
      text: "*He inclines his head from his seat by the window, a weiqi stone still balanced between two fingers.* “Congratulations on {realm}, my lord. I felt the board shift across three provinces; several hypocrites have just lost their sleep.”",
      thought: "They called me mad for reading the archives, yet here stands the proof rising faster than fate can ink.",
    },
    {
      band: "mid",
      text: "*A neatly folded dispatch arrives wrapped around an ivory fan-rib, his script immaculate.* “With {realm} secured, my lord, our diplomatic leverage has doubled overnight. Shall we draft the polite letters, or the terrifying ones?”",
      thought: "A strategist spends a lifetime waiting for a hand worthy of the board, and I have found mine.",
    },
    {
      band: "late",
      text: "*Xie Wuyou pours oolong with an unusually steady smile, gazing out at the hushed cloud-sea.* “{realm}. The Annals of Ash have no quotation grand enough for tonight, my lord; I shall have to invent a new chapter myself.”",
      thought: "Even Heaven's smug ledgers must be trembling right now, and I could not ask for a sweeter vindication.",
    },
    {
      band: "late",
      flag: "ms_xiewuyou_4",
      text: "*He bows deeply from the waist, his obsidian fan resting flat against his palm.* “You have stepped beyond every snare they laid, brother in ink. Name the next province we turn upside down, and I will lay the stones.”",
      thought: "To stand beside a sovereign who breaks the game itself is the finest triumph a schemer can know.",
    },
  ],

  chilian: [
    {
      band: "early",
      text: "*A scarlet courier-talisman unfurls in warm vapour above your desk, smelling of hot-spring steam.* “Oh? {realm} already, boy? Careful. Climb any faster and I might actually bother learning your little sect's timetable.”",
      thought: "Three centuries of boredom, and this upstart already has me checking the northern wind.",
    },
    {
      band: "early",
      text: "*A Crimson Gorge rider leaves a small clay flask of spring-warmed wine at your gate with a mocking note.* “A tiny toast for a tiny step. Drink it quickly, boy, and come show me when your fangs grow in properly.”",
      thought: "He is far too composed for someone supposed to be young, which makes teasing him irresistible.",
    },
    {
      band: "mid",
      needs: ["yunxi"], text: "*Red lotus petals drift out of a sealed obsidian tube sent from the Gorge, still hot to the touch.* “My bathing pools simmered an hour early when you took {realm}, boy. Impertinent of you. Come kneel beside the steam and explain yourself.”",
      thought: "Yun Xi must be grinding her teeth over that tremor, which makes his rise twice as sweet.",
    },
    {
      band: "mid",
      text: "*A silk-lined courier box arrives carrying velvet lotus incense and a languid, imperious line.* “I hear {realm} made the orthodox sects choke on their broth. Good. Next time you visit my gorge, you may pour the wine from a little closer.”",
      thought: "No man has held my gaze without blinking in three hundred years, and now he climbs to meet it.",
    },
    {
      band: "late",
      text: "*A crimson war-lantern arrives by swift demon messenger, humming with heat and sealed with her personal lotus mark.* “{realm}, and the very mist between our domains caught fire. Stop pretending to be humble, {name}. Come claim the seat beside my throne.”",
      thought: "I swore no one would ever tame me, yet sharing a summit with him does not feel like surrender.",
    },
    {
      band: "late",
      needs: ["chiyue"], text: "*A warm parchment carried by scarlet wind unfurls across your table, her brushwork bold and unguarded.* “Even my grandmother's old mountain must have heard that crossing. Come to the hot spring tonight, boy; my terms have changed, and you will like them.”",
      thought: "Three centuries of games, and at last someone climbed high enough to play as my equal.",
    },
  ],

  zhaolinyu: [
    {
      band: "early",
      text: "*A crisp click of a golden abacus bead announces Zhao Linyu in your doorway.* “{realm}. Noted. I have already bumped Cloudpeak's credit line upward; try not to spend it all in one auction.”",
      thought: "Every rival house mocked my early investment, and now they are scrambling to match his pace.",
    },
    {
      band: "early",
      text: "*A small gilded box of unopened tea bricks sits neatly on your study corner with an itemised tag.* “Complimentary gift for a timely breakthrough, Sovereign. Let's call it... retaining goodwill with a rising partner.”",
      thought: "He never boasts about his worth, which makes appraising him far more dangerous to my composure.",
    },
    {
      band: "mid",
      text: "*Zhao Linyu taps her ledger against her wrist, eyes glinting with amused calculation.* “Crossing into {realm} just doubled the price of every deed bearing your seal. Sit down. We should discuss the interest owed to your favourite heiress.”",
      thought: "I stopped counting the stones he brings me and started counting the hours until he visits.",
    },
    {
      band: "mid",
      text: "*She sweeps in wearing gold-threaded silk and pours two glasses without checking the vintage.* “Three auctioneers fainted at the tremor. Well, one fainted and two dropped jade bowls. Worth every coin to watch you claim {realm}.”",
      thought: "For once I put down the abacus, because no bead on earth measures how proud I feel right now.",
    },
    {
      band: "late",
      text: "*Zhao Linyu closes her ledger altogether and rests both palms flat on your desk, her tone startlingly plain.* “{realm}. Not a vault in the Metropolis can price what you just did, {name}. Tonight I am off the clock.”",
      thought: "Everything I own has a bid attached, except this man and the peace I feel beside him.",
    },
    {
      band: "late",
      text: "*She fastens a gold-embroidered tassel onto your belt with steady fingers and meets your gaze.* “Let the merchant guilds scramble to rewrite their books. You reached {realm}, and the Golden Vault stands squarely behind its Sovereign.”",
      thought: "I refused every price Heaven wrote for me, and choosing him remains the best bargain of my life.",
    },
  ],

  liuqing: [
    {
      band: "early",
      text: "*A slender slip smelling of orchid perfume slips cleanly out of your sleeve as you step from seclusion.* “{realm} already, patron? Shall we say... certain gossips at the harbour owe me a very nice bottle of wine?”",
      thought: "He climbs quietly, the way clever people always do when they mean to own the room.",
    },
    {
      band: "early",
      text: "*Liu Qing leans over the lantern rail, humming softly behind her silk fan.* “A fresh realm, an unruffled robe, and half the courtyard staring. Tell me, my dear: did you plan the entrance, or does grandeur simply follow you?”",
      thought: "Most patrons buy noise; he commands stillness without spending a copper.",
    },
    {
      band: "mid",
      text: "*She pauses beside your table pouring warm wine only after you nod, her smile full of velvet mischief.* “Entering {realm} gave my informants three new rumours, two nervous envoys, and one very pleased courtesan. Shall we discuss the last one first?”",
      thought: "I bought my freedom with other men's secrets, yet I keep giving him mine for nothing.",
    },
    {
      band: "mid",
      text: "*A lantern-shaped wax seal breaks cleanly over a note written in languid, looping script.* “I closed the parlour early tonight, my dear. A {realm} breakthrough deserves wine poured by someone who knows exactly what you are hiding.”",
      thought: "Trying to outmanoeuvre him is like catching moonlight in silk, and I never want to stop trying.",
    },
    {
      band: "late",
      text: "*Liu Qing awaits you in the quiet hour after the last lamp dims, her usual double meanings stripped bare.* “The entire sky leaned down to listen when you reached {realm}, {name}. No guests tonight: only me, if you still want company.”",
      thought: "I once swore no one would ever hold the room over me, yet sitting beside him feels like coming home.",
    },
    {
      band: "late",
      text: "*She presses a warm kiss to the back of your wrist and laughs softly into the dark.* “Every court from Jade Harbour to the clouds is whispering your name tonight. Let them guess the secret; I know how gentle your hands are.”",
      thought: "All those years guarding my heart, and he simply walked past the lanterns without forcing a single lock.",
    },
  ],

  baizhan: [
    {
      band: "early",
      text: "*Bai Zhan gives one solid nod from the courtyard bench, setting his spear upright beside his boot.* “{realm}, Captain. Clean air around you now. Road's long, and you're making good time.”",
      thought: "No wasted breath and no swagger, just steady pace like a good march.",
    },
    {
      band: "early",
      text: "*A canteen of cold mountain water and two wrapped journey cakes sit waiting on the stone step.* “Heard the doors unbar. Breakthroughs dry a man's throat faster than a mountain pass. Drink first, talk after.”",
      thought: "A leader who climbs without losing his footing keeps everyone behind him alive.",
    },
    {
      band: "mid",
      text: "*He tests the balance of his gilded spear and lets out a brief, approving grunt.* “Felt {realm} roll across the stables, Captain. Mules didn't bolt, just pricked their ears. Even beasts know a steady hand.”",
      thought: "I have guarded caravans across seven passes, and I have never stood beside steel this true.",
    },
    {
      band: "mid",
      flag: "bond_baizhan_complete",
      text: "*Bai Zhan grips your shoulder once with calloused certainty, nodding toward the high ridge.* “You took {realm} without a scratch. Good. Whenever the next rough road opens, my spear walks point for you, Brother.”",
      thought: "He taught me to write the word brother, and every step he takes honours it.",
    },
    {
      band: "late",
      flag: "bond_baizhan_complete",
      minTale: 3, text: "*The frontier captain stands bareheaded in the settling wind, looking up at the cleared heavens before nodding firmly.* “{realm}. Furthest pass I've ever seen a man reach, Brother. Still got rations enough to walk beside you.”",
      thought: "I used to think my road ended on a bandit ridge, yet here I stand watching him redraw the map.",
    },
    {
      band: "late",
      flag: "bond_baizhan_complete",
      text: "*He pours two plain tin mugs of hot tea beside the gate brazier and hands you the fuller one.* “Storm settled. Whole mountain feels safer tonight. Rest your legs, Brother; I have the watch.”",
      thought: "Few words are needed when a man proves himself at every milestone along the road.",
    },
  ],

  fengzhi: [
    {
      band: "early",
      text: "*A jade-sealed dispatch arrives from Jade Merchant Metropolis by fast courier, its script cool and exact.* “It is decreed that Cloudpeak's rising aura has been noted in Our ledgers. A tidy step into {realm}, Sovereign. Keep moving.”",
      thought: "He advances like a master placing stones in the opening corners, quiet until the trap snaps shut.",
    },
    {
      band: "early",
      text: "*A velvet pouch containing two smooth weiqi stones arrives by harbour post with a crisp note.* “One stone for your breakthrough, one for the move you have not shown Us yet. Do not bore me on the next crossing.”",
      thought: "My brothers would choke if they saw how effortlessly he outpaces their cherished prodigies.",
    },
    {
      band: "mid",
      text: "*A gilded scroll delivered by spire-hawk unfurls with a faint scent of cedar and tariff ink.* “Our harbour bells rang unbidden when you claimed {realm}. We had the magistrates pretend it was a tide signal, though I knew better.”",
      thought: "I dropped the royal plural on the last line without meaning to, and I will not bother rewriting it.",
    },
    {
      band: "mid",
      text: "*An envoy bows at your gate bearing a small ivory star-chart and a private slip beneath the imperial ribbon.* “Well played, Sovereign. Reaching {realm} has already made three greedy clans polite to my envoys. Come visit the observatory soon; I owe you a rematch.”",
      thought: "Every stone he lays strengthens both our citadels, and I find myself waiting eagerly for his footsteps.",
    },
    {
      band: "late",
      text: "*A personal missive sealed twice with her jade signet arrives by swift rider, her hand unusually unguarded.* “The entire Metropolis looked north when {realm} broke across the sky. I dismissed my ministers so I could smile in private, {name}.”",
      thought: "Exile taught me to trust nothing but gold and walls, yet his rise makes me trust tomorrow.",
    },
    {
      band: "late",
      text: "*A lacquered box from the Jade Capital carries a single loose golden hairpin resting atop a folded letter.* “It is decreed that no mere courier can convey my pride at your {realm} ascension. Come to my spire when the dust clears; the star maps can wait.”",
      thought: "Let the court keep its brittle crowns; standing equal with him is worth ten empires.",
    },
  ],

  yaoling: [
    {
      band: "early",
      text: "*Yao Ling bounces barefoot up the stone steps cradling a tiny jar of morning dew.* “Mm-hm! I knew you were about to reach {realm}, Sunlight! All the mint by the wall leaned toward your room before sunrise!”",
      thought: "Three hundred springs I have watched things sprout, and he still grows faster than bamboo after rain.",
    },
    {
      band: "early",
      text: "*Three fresh spirit-leaves are arranged in a cheerful grin right outside your threshold.* “Leaf one for stepping up, leaf two for not scorching your roots, and leaf three so you come sit in the sun with me!”",
      thought: "He smells like rain and warm cedar after a breakthrough, which makes my petals want to open.",
    },
    {
      band: "mid",
      text: "*She hurries over humming a bright tune, smudging herb-pollen onto your cuff while checking your shoulders.* “Whoa! {realm}! When I was a sprout this valley was a swamp, and not even the ancient oaks gave off warmth like yours, Sunlight!”",
      thought: "I pretended to check for bruises just so I could keep my palms against his warmth a little longer.",
    },
    {
      band: "mid",
      text: "*A woven basket brimming with dew-glazed spirit berries waits on your stone table with a leaf-drawn border.* “The terrace herbs are practically singing after your {realm} crossing! Eat two right now, mm-hm. Growing tall takes good soil!”",
      thought: "Everyone calls him fearsome, yet every living root on this mountain leans toward him in trust.",
    },
    {
      band: "late",
      text: "*Yao Ling stands barefoot among sudden night-blooming lotuses, eyes sparkling wide with quiet awe.* “Look what you did, Sunlight... every dormant seed on Cloudpeak woke up when you stepped into {realm}. Even an old root like me feels brand new.”",
      thought: "Three centuries of hiding from cauldrons, and now I get to bloom right beneath his sky.",
    },
    {
      band: "late",
      minTale: 4, text: "*She presses a cool, fragrant sprig behind your ear and grins up without a trace of shyness.* “You touched {realm} and still bent down so I could reach! Stay in the grove with me tonight; the bamboo promised not to peek!”",
      thought: "No matter how high his branches climb into heaven, I know my roots are tangled safely with his.",
    },
  ],

  xiuyin: [
    {
      band: "early",
      text: "*Xiu Yin pauses by the bamboo corridor holding her jade flute, tilting her head with quiet precision.* “Your {realm} crossing balanced three stray eddies in the courtyard array. Very neat... efficient, I mean. Well done, Sovereign.”",
      thought: "His qi flows with no wasted strokes at all, like a poem written in clean geometry.",
    },
    {
      band: "early",
      text: "*A slim slip of formation paper rests neatly beside your teacup, marked with two delicate ink chimes.* “The rhythm of your breakthrough stayed in key from start to finish. I... noted it down. For study. Mm.”",
      thought: "I corrected my margin notes three times so they would not look too much like admiration.",
    },
    {
      band: "mid",
      text: "*She steps softly out of the mist pavilion, her eyes widening slightly as she senses your settled aura.* “{realm} added a harmonic resonance to the Spirit Vein that I did not think possible. Would you... stay a moment while I trace it?”",
      thought: "Every array I draw used to have one blank line, and now that line hums whenever he walks past.",
    },
    {
      band: "mid",
      text: "*A quiet flute note hangs in the rain outside your window before she slips a folded chart beneath the sill.* “Congratulations on {realm}. I recalibrated the west lanterns so your new aura will not shatter them. And because... I wanted to hear you play along. Mm.”",
      thought: "My ears are burning again, yet at least I did not miss the final note this time.",
    },
    {
      band: "late",
      text: "*Xiu Yin lowers her flute and catches the hem of your sleeve with startling gentleness.* “When you entered {realm}, every formation across Cloudpeak sang a single unbroken chord. No scholar in history has ever drawn a line as pure as you, {name}.”",
      thought: "For three years I hid behind mist and ink, and now I only want to stand in his light.",
    },
    {
      band: "late",
      text: "*She stands beside you listening to rain strike the bamboo, her voice soft and entirely steady.* “I stopped trying to map your ceiling tonight. {realm} is beyond geometry... so I will simply stay close and listen. Mm.”",
      thought: "Even without a single wasted line, there are no words clean enough for how deeply I treasure him.",
    },
  ],

  guwen: [
    {
      band: "early",
      text: "*Gu Wen intercepts you outside the herb path and catches your wrist before you can greet him.* “Hm. Steady beat, clear channels, mild heat from crossing into {realm}. Acceptable work, Patient. Drink two cups of water and skip heavy wine tonight.”",
      thought: "Few cultivators climb without bruising their own veins, which makes examining him strangely restful.",
    },
    {
      band: "early",
      text: "*A small paper packet of bitter tonic herbs sits beside a single crisp sentence from his folio.* “Your breakthrough shook two jars off my shelf. Consider this bill paid if you let me check your pulse before dusk.”",
      thought: "He actually listens to medical advice half the time, putting him well ahead of everyone else on this ridge.",
    },
    {
      band: "mid",
      flag: "ms_guwen_4",
      text: "*He adjusts his spectacles over an annotated ledger, mouth twitching in dry approval.* “{realm}. My folio notes that rapid ascents usually invite qi deviation; your meridians appear to have missed that lecture, Brother.”",
      thought: "Whatever storms await us down the mountain, his constitution is sounder than any medicine I could compound.",
    },
    {
      band: "mid",
      text: "*Gu Wen pours two modest cups of bitter tea and slides one across the clinic table.* “Hm. Felt that crossing from the apothecary. Not a shred of blight or haste in it. Well done. Now sit while I update your chart.”",
      thought: "I spent decades watching corrupt masters poison themselves for power, so watching an honest climb heals something in me too.",
    },
    {
      band: "late",
      flag: "ms_guwen_4",
      text: "*The physician lays down his brush and takes your wrist with quiet, unhurried solemnity.* “{realm}. Your pulse sounds like a deep river beneath winter ice, Brother. My folio has no chapter for this; I am glad I lived to write one.”",
      thought: "To swear brotherhood with a man who carries such power without cruelty is a rare grace.",
    },
    {
      band: "late",
      flag: "ms_guwen_4",
      text: "*Gu Wen raises his teacup in a rare, unmistakable smile as the sky clears over the clinic roof.* “Even my oldest patients slept easier once your {realm} aura settled over the peak. Keep yourself whole, Brother; I refuse to mend legends at midnight.”",
      thought: "A clear conscience and a steady flame are all a physician needs, and tonight Cloudpeak has both.",
    },
  ],

  xuanji: [
    {
      band: "early",
      text: "*A bamboo-scented letter arrives by Sanctuary courier alongside a tin of late-harvest tea leaves.* “Mm. You stepped into {realm} without spilling a drop of your own calm, young man. Steep these slowly; haste ruins good water and good cultivators alike.”",
      thought: "He moves with the patience of someone who has already lived through two dynasties.",
    },
    {
      band: "early",
      text: "*An emerald ribbon binds a small porcelain phial of spring-water sent from Bamboo Sanctuary.* “My attendant heard your bells from the ridge road and dropped her tray. Well done. We'll see what you make of the next climb.”",
      thought: "It amuses me how easily he wakes curiosity in an old widow who thought she had seen everything.",
    },
    {
      band: "mid",
      text: "*A courier in green linen delivers a basket of warm spirit peaches and an unhurried note in Xuan Ji's hand.* “Even the oldest carp in my Sanctuary pools rose to the surface when you reached {realm}. Do bring yourself back to my springs before the season turns, young man.”",
      thought: "Two centuries of quiet taught me how to wait, yet I find myself checking the valley path far too often.",
    },
    {
      band: "mid",
      text: "*Pressed bamboo leaves tumble from a waxed scroll sent south from her mist terrace.* “Mm. {realm} sits comfortably on your shoulders, far too comfortably for anyone your supposed age. Come sit beside my kettle and let me inspect your meridians properly.”",
      thought: "If the Sanctuary elders call my fondness a scandal, they are welcome to watch me pour him another cup.",
    },
    {
      band: "late",
      text: "*A jade boat-token arrives by senior envoy, wrapped in emerald silk that smells faintly of century-old lotus.* “When {realm} broke across the clouds, every warm spring in my domain sang like a tuned bowl. You have outgrown every jest I used to tease you with, {name}.”",
      thought: "I buried a husband and two generations of friends, never imagining a man this bright would reach for my hand.",
    },
    {
      band: "late",
      text: "*A handwritten letter sealed with her personal widow's ring reaches your hall before dawn.* “No more pretending haste is beneath me. Come to Bamboo Sanctuary as soon as your sky settles. Tonight even this unhurried matriarch is eager to hold you.”",
      thought: "Whatever storms follow his ascension, my springs will remain his quiet harbour for as long as I draw breath.",
    },
  ],

  qinshuang: [
    {
      band: "early",
      text: "*Sparks crackle off Qin Shuang's scabbard as she plants herself squarely in front of your veranda.* “{realm}?! That doesn't count. I was halfway through my morning drills! Get your blade and give me five bouts right now!”",
      thought: "Every time he jumps ahead, my fingers itch to chase him until thunder answers back.",
    },
    {
      band: "early",
      text: "*Two skewers of spicy mutton are shoved briskly into your hand while she refuses to meet your eyes.* “Breakthroughs burn strength, and I won't beat a hungry rival. Eat, then meet me at the northern stone!”",
      thought: "My face is hot again, which is purely from the charcoal grill and nothing else.",
    },
    {
      band: "mid",
      text: "*Qin Shuang leans her thunder-sabre over one shoulder, grinning fiercely despite the pink along her ears.* “Half the arena dust lifted off the ground when you crossed into {realm}! Fine. That makes my tally harder, which means beating you will taste twice as good!”",
      thought: "No cousin and no rigged tournament ever pushed my sabre the way one glance from him does.",
    },
    {
      band: "mid",
      text: "*A small wooden tally-stick lands on your bench with one fresh notch carved deep into the grain.* “That notch is for your {realm} crossing, my rival. Do not get comfortable up there; lightning catches up faster than you think!”",
      thought: "I hated admitting how much I liked standing in his courtyard, yet now nowhere else feels right.",
    },
    {
      band: "late",
      text: "*For once Qin Shuang stays quiet for a whole heartbeat, her hand resting lightly over her thunder-sabre.* “The storm over Cloudpeak answered when you claimed {realm}, {name}. Even my blade went still to listen... stay equal with me, alright?”",
      thought: "I came here looking for a rival to topple and somehow found the only person I never want to lose sight of.",
    },
    {
      band: "late",
      text: "*She steps right up beneath your eaves, chin lifted and gaze blazing with unguarded devotion.* “{realm}! Let every arrogant clan in Frostveil chew on that news! Tonight skip the speeches: spar me once, then share my skewers by the brazier.”",
      thought: "Let heaven thunder all it pleases; standing shoulder to shoulder with him feels like owning the storm.",
    },
  ],

  yingxue: [
    {
      band: "early",
      text: "*Ying Xue sniffs the chill morning breeze outside your porch and drops a neatly dressed pheasant at your threshold.* “Wind's turned sharp around you, Big Cat. {realm} smells clean. Roast it before it goes cold.”",
      thought: "A hunter who grows quietly is always deadlier than the ones howling on the ridge.",
    },
    {
      band: "early",
      text: "*A heavy clay jug of mulled wine rests beside your brazier with charcoal tally marks along the neck.* “Noticed the snow slide off your roof early. Warm drink after a realm climb keeps frost out of the marrow.”",
      thought: "He never asks why I leave game at his door, which is why I keep doing it.",
    },
    {
      band: "mid",
      text: "*She slips off her wolf-fur cloak beside your hearth and leans her shoulder squarely against yours.* “{realm} sent every wolf on the northern ridge belly-down in the pines. Practical move sitting near you tonight; you're running warmer than the coals.”",
      thought: "Everyone else stiffens when his pressure rises, yet all I want is to curl closer to the heat.",
    },
    {
      band: "mid",
      text: "*Two iron tracking-pins anchor a scrap of birch bark to your doorpost.* “Three rival scouts fled south the instant you hit {realm}. Saved me arrow-shafts. Come drink mulled wine with me once the court clears.”",
      thought: "Three star-tombs could not rattle my pulse, yet one quiet smile from him still manages it.",
    },
    {
      band: "late",
      text: "*Ying Xue kneels briefly to brush fresh snow from her boots, then meets your gaze with fierce, quiet loyalty.* “Even the deep-winter wind bowed off the crest when you took {realm}, Big Cat. Point wherever you want hunted; my boots are already laced.”",
      thought: "I walked out of tombs alone all my life, and now I would follow his tracks straight to the edge of heaven.",
    },
    {
      band: "late",
      text: "*She drapes half her thick wolf-pelt across your knees by the crackling fire without a single wasted word.* “Sky's quiet now. You climbed higher than any predator I've ever tracked, {name}. Sit still and share the warmth.”",
      thought: "No words like gratitude ever sat right on my tongue, so keeping his hearth warm will have to say it for me.",
    },
  ],

  yanfeiyan: [
    {
      band: "early",
      text: "*Yan Feiyan pulls a warm steamed bun from his coat pocket and sets it cleanly on your parapet.* “{realm}, My Lord. Heard the air snap from the drill yard. Eat first; no campaign ever survived an empty stomach. Noted.”",
      thought: "A commander who sharpens his own steel never asks soldiers to bleed for nothing.",
    },
    {
      band: "early",
      text: "*The marshal snaps a crisp camp salute as you step past the barracks archway.* “Clean crossing. Men noticed the banner poles hummed; morale just went up half a measure. Carry on, My Lord.”",
      thought: "Good iron does not crack under weight, and this lord has weight to spare.",
    },
    {
      band: "mid",
      text: "*He stands beside the granary ledger nodding slowly, his scarred knuckles resting on his belt.* “{realm} rolled right over the stockade wall, My Lord. Two hundred veterans stopped sharpening spears just to grin. That kind of strength feeds an army better than speeches.”",
      thought: "Three thousand marched to the Iron Gate and eight hundred walked out; under his banner I swear we will not lose another line to court rot.",
    },
    {
      band: "mid",
      flag: "bond_yanfeiyan_complete",
      text: "*Yan Feiyan hands you a dented tin cup of hot millet broth with a dry grunt of approval.* “Noted: you reached {realm} without breaking formation or losing breath. Drink up, Brother; we drill the vanguard at first light.”",
      thought: "I spent twenty years watching soft nobles spend soldiers like copper, so following a true marshal feels like breathing clean air.",
    },
    {
      band: "late",
      flag: "bond_yanfeiyan_complete",
      text: "*The veteran stands rigid beneath the blood-red banner in the fading light, his hoarse voice thick with rare emotion.* “{realm}, Brother. Every sentry on the ridge stood taller when the clouds parted. With you at the head, my men are coming home alive.”",
      thought: "Three thousand names I carry in my memory, and tonight I finally believe the living have a wall that will not fall.",
    },
    {
      band: "late",
      flag: "bond_yanfeiyan_complete",
      text: "*He sets two full bowls of steaming rice and braised ribs onto the camp crate between you.* “Whole province heard you step into {realm}. Eat every grain, Brother; legends still need rations before marching on heaven.”",
      thought: "No courtier's decree could buy the honour of standing on his left when the drums sound.",
    },
  ],

  lengshuang: [
    {
      band: "early",
      text: "*A frost-rimmed courier tube from Frostveil splits open cleanly on your table, chilling the wood beneath.* “Our scouts reported your {realm} crossing before midday. Passable progress, Sovereign. Do not mistake a first thaw for spring. That is all.”",
      thought: "I rewrote that line twice so it would not sound as though I had been watching the southern ridge.",
    },
    {
      band: "early",
      text: "*A silver ice-seal breaks to reveal three spare sentences brushed on heavy winter parchment.* “Adequate discipline. Your aura reached {realm} without crude bluster, rare among southern lords. Continue.”",
      thought: "Most men shout when they gain an inch; his quiet rise is dangerously easy to respect.",
    },
    {
      band: "mid",
      needs: ["yingxue"], text: "*A northern falcon lands briefly on your parapet carrying a glacial cylinder tied with white silk.* “The glaciers beyond Our walls groaned once at dawn when you entered {realm}. We had no need of courtiers to name the cause.”",
      thought: "Ying Xue noticed me smiling at the snow this morning, which means she is sweeping the courtyard tomorrow.",
    },
    {
      band: "mid",
      text: "*A letter written in crisp, restrained ink arrives from the Ice Palace alongside a carved frost-jade token.* “Reaching {realm} places you well beyond ordinary prophecies, Sovereign. When winter quiets your mountain, come warm your hands beside my hearth.”",
      thought: "No one else in Frostveil has ever seen that hearth lit, and I find I want him there before the next blizzard.",
    },
    {
      band: "late",
      text: "*A single white gauntlet arrives by royal Frostveil rider inside a cedar casket, resting atop a brief, unguarded note.* “The northern sky split clean into starlight when you claimed {realm}, {name}. Come north when you are able; I will keep the throne room empty.”",
      thought: "Every courtier in Frostveil knows what sending that gauntlet means, yet my hand did not hesitate once.",
    },
    {
      band: "late",
      text: "*Snowflakes drift from an unsealed royal missive delivered straight from the Snow Queen's spire.* “Two thrones rarely answer one another across leagues of ice, yet mine answered your {realm} ascension. Stand tall, Sovereign; I am watching.”",
      thought: "I swore I would sooner freeze than yield to fate, yet standing beside him feels like winter finally finding its fire.",
    },
  ],

  duguxue: [
    {
      band: "early",
      text: "*Dugu Xue grins over a nicked iron blade, tossing you a clay jar of raw sorghum spirit.* “{realm}! Ha! Felt the edge in that breath from three courtyards away. Drink a mouthful and let me test your guard.”",
      thought: "His stance gets cleaner every time he climbs, which means I finally have someone who will not break.",
    },
    {
      band: "early",
      text: "*A clean whetstone thumps onto your stone rail beside a rough charcoal slash.* “Not bad. Keep sharpening that aura until even the Tomb's ghosts sit up to watch.”",
      thought: "Most men want gentle praise after a breakthrough; he laughs right back when I swing.",
    },
    {
      band: "mid",
      text: "*She hops down from the arena wall landing lightly on her heels, eyes bright with battle-lust.* “Entering {realm} made every sword in my rack rattle against its scabbard! Best sound I've heard all month. Ten bouts. Now!”",
      thought: "If he keeps climbing like this, I will have to stay on his heels just to earn the next bout.",
    },
    {
      band: "mid",
      text: "*Dugu Xue hooks two fingers into your collar and inspects your shoulders like she is grading forged steel.* “No cracks, no sluggish edge, and {realm} sitting heavy in your wrists. Good. Stay out here with me after the spar too.”",
      thought: "I never ask anyone for company, yet sitting beside him with a shared jar beats every silent night I knew.",
    },
    {
      band: "late",
      text: "*She plants her scarred blade upright in the flagstones and lets out a fierce, ringing laugh beneath the clearing clouds.* “By the Tomb! {realm}! Heaven itself flinched when you drew breath, {name}. Come on; let us see if any edge alive can match us now!”",
      thought: "I walked out of the Dugu Tomb alone, yet beside him I feel like an entire blade-house reborn.",
    },
    {
      band: "late",
      text: "*Dugu Xue knocks her brow briefly against your shoulder, unusually still as the mountain wind settles.* “Stronger than every legend they tried to chain me to. Keep your guard sharp, {name}; I am not finished chasing you.”",
      thought: "For the first time since childhood, winning does not matter half as much as having him stand across from me.",
    },
  ],

  yanming: [
    {
      band: "early",
      text: "*Yan Ming laughs loud enough to rattle the forge shutters as she wipes soot across her cheek.* “Well now, {realm} already, Sovereign! Even my bellows drew a deeper breath when your qi popped. Come grab an amber ale before it warms!”",
      thought: "Good steel rings true on the first fold, and this man has not shown a single flaw yet.",
    },
    {
      band: "early",
      text: "*A freshly hammered iron trivet rests under a hot mug of spiced ale on your veranda.* “Made it while your seclusion doors were shut. Climb quick, Sovereign, or my anvil will start getting jealous.”",
      thought: "Teasing him is half the fun of living up on Cloudpeak, and his smile is the other half.",
    },
    {
      band: "mid",
      minTale: 3, text: "*She rests her bare, heat-flushed forearms on your desk and eyes you with earthy amusement.* “{realm}! My furnace embers jumped three spans high when you crossed. Sit still; let me check whether that new temper left any rough edges.”",
      thought: "Watching him grow stronger warms my bones better than any volcanic hearth back in the Wastes.",
    },
    {
      band: "mid",
      text: "*A heavy oiled blade-cloth lands on your knee, smelling of cedar smoke and hot iron.* “Every ingot in the smithy hummed like a bell when {realm} settled. Come down to the forge tonight; the coals are banked and the ale is cold.”",
      thought: "I spent years dreading the weapon I was meant to hammer, and now I only want to forge things for his hand.",
    },
    {
      band: "late",
      minTale: 4, text: "*Yan Ming stands barefoot by the cooling trough, her big laugh softening into startled tenderness.* “{realm}, {name}... the twelfth bell rang all by itself without a crack in the bronze. You really went and tempered yourself straight through heaven.”",
      thought: "When I am scared I stop teasing and call him by his name, yet tonight my heart is simply full.",
    },
    {
      band: "late",
      text: "*She catches both your hands, thumbing the calluses on your palms with glowing pride.* “Not a flaw in the fold, not a blister out of place. Come lean against my hearth tonight, Sovereign; even legendary steel needs a warm quench.”",
      thought: "Iron lasts a century if forged honest, and whatever we have built here is going to outlast the mountains.",
    },
  ],

  tieshan: [
    {
      band: "early",
      text: "*Tie Shan knocks twice on your doorpost, then twice on your shoulder with a deadpan nod.* “{realm}, Sect Master. Wall held. You held better. Soup's on at dusk.”",
      thought: "Good timber and honest rivets hold up in a quake, and so does he.",
    },
    {
      band: "early",
      text: "*A thick wooden bowl of turnip and marrow broth waits steaming beside your boots.* “Breakthroughs hollow out the ribs. Eat while it's hot; we can talk fortifications tomorrow.”",
      thought: "Young lords usually forget to eat when chasing realms, so someone has to mind the pot.",
    },
    {
      band: "mid",
      flag: "ms_tieshan_4",
      text: "*The veteran shield-bearer tests a gate beam with his knuckles and lets out a quiet grunt.* “Felt {realm} roll right through the ramparts, little brother. Not a single stone shifted. Means your footing's honest.”",
      thought: "I have stood behind a dozen banners, and none of them felt as solid as standing behind his.",
    },
    {
      band: "mid",
      text: "*Tie Shan hands you a freshly wrapped flatbread stuffed with spiced beef as the sunset hits the wall.* “Stronger again. Good. Means fewer people on this mountain have to bury their kin. Eat up.”",
      thought: "Every step he climbs makes the breach smaller and the people behind us safer.",
    },
    {
      band: "late",
      flag: "ms_tieshan_4",
      text: "*He plants his great iron shield upright beside the steps and bows his grey head once in solemn brotherhood.* “{realm}, little brother. Held the Iron Gate nineteen days once. Felt smaller than the air around you tonight.”",
      thought: "Heaven wanted me dead shielding a boy's glory, yet here I stand watching my brother touch the sky.",
    },
    {
      band: "late",
      flag: "ms_tieshan_4",
      text: "*Tie Shan ladles two generous bowls from a simmering camp kettle and sets the bigger one before you.* “Sky's quiet now. Sit on the wall with me a spell, little brother; quiet watches are best shared.”",
      thought: "A man does not need speeches when the broth is warm and the brother beside him is unbreakable.",
    },
  ],

  fengling: [
    {
      band: "early",
      text: "*A dust-streaked outrider from the Twelve Banners drops a battered bronze flask at your gate with a bold scrawl.* “{realm} already?! Hah! Keep climbing, villain; I don't besiege small hills!”",
      thought: "Every time his name rides south on the wind, my officers drink faster and laugh louder.",
    },
    {
      band: "early",
      text: "*A scorched drum-skin scrap arrives by courier pigeon, inked in sweeping camp-hand.* “Heard your little peak rattled. Good start. Next time bring molten spirit wine and let us test whether your grip got stronger.”",
      thought: "He cheats quieter than I do, which is why I already like him better than half my generals.",
    },
    {
      band: "mid",
      needs: ["lengshuang"], text: "*A war-horn messenger gallops through Cloudpeak's arch bearing a captured crimson tassel and a loud letter.* “Twelve banners snapped straight north when you crossed into {realm}! Even my baggage train cheered; now get down to the Wastes before my ale goes flat!”",
      thought: "Leng Shuang probably wrote him something icy and dull; mine will make him laugh first.",
    },
    {
      band: "mid",
      text: "*A heavy iron-bound cask arrives by convoy with a wax thumbprint and her crooked, fearless script.* “{realm} suits you, villain. Every rival warlord along the border just stopped talking about destiny and started digging trenches. Drinks are on me.”",
      thought: "I used to think love was a polite city word until he matched me blow for blow without flinching.",
    },
    {
      band: "late",
      text: "*Her personal standard-bearer rides up Cloudpeak bearing a scarlet seal and a surprisingly neat letter.* “The drums in my camp beat without hands when you reached {realm}, {name}. Twelve banners salute you, and their War-Queen is saving the tiger-pelt divan for your visit.”",
      thought: "Took four sheets of paper to write that without blotting, and I do not regret a single drop of ink.",
    },
    {
      band: "late",
      text: "*A sealed war-dispatch arrives smelling of campfire smoke and spiced spirit wine.* “No siege in my life ever shook the sky the way your {realm} ascension did. Come claim your war tribute in person, villain; I won't even cheat on the first pour.”",
      thought: "Thirteen banners under one oath, and not a soul under heaven dares call me fated to anyone else.",
    },
  ],

  meiying: [
    {
      band: "early",
      text: "*Three illusory foxes bow in unison along your veranda rail before dissolving into Mei Ying's purring laugh.* “Ooh… {realm}, darling liar? Careful now, grow any brighter and you'll ruin all my favourite shadows.”",
      thought: "He looked straight at the real me before I even dropped the glamour, the infuriating creature.",
    },
    {
      band: "early",
      text: "*A stolen imperial hairpin twirls lazily between her fingers as she perches on your study desk.* “Felt that little spark from the peach grove. Adorable, though I expect a much grander show before I applaud properly.”",
      thought: "Nine hundred years of fools, and somehow this tiny step from him is more thrilling than an emperor's court.",
    },
    {
      band: "mid",
      text: "*Her single real tail curls possessively around your wrist the instant your door opens.* “{realm} already, little villain? Half the women on this peak just turned their heads, so I am claiming first congratulations before anyone gets ideas.”",
      thought: "I pretend it is all theatre, yet my heart genuinely raced when his aura rolled across the tiles.",
    },
    {
      band: "mid",
      text: "*A violet fox-fire lantern hovers neatly beside your pillow, warming the air with sweet plum scent.* “That crossing rattled even my best illusions, darling. Come sit close tonight: no mirrors, no copies, just me.”",
      thought: "Every time I drop the tricks around him, the silence feels frightening and wonderful all at once.",
    },
    {
      band: "late",
      minTale: 4, text: "*Mei Ying steps out of the moonlight without a single flourish or glamour, her voice astonishingly plain.* “When you entered {realm}, {name}, even the stars blinked. Nine hundred years I played games to stay warm... tonight I do not need a single lie.”",
      thought: "He climbed high enough to rattle heaven, and still he reaches straight for my real hand.",
    },
    {
      band: "late",
      text: "*She drapes herself across your arm with wicked triumph, silver eyes shining through the settling dusk.* “Let every prim saint in the Nine Provinces weep over your {realm} aura! Come inside, darling liar; I have a celebration with nothing up my sleeves.”",
      thought: "Loneliness lasted centuries, and now one smile from him turns the whole sky into our parlour.",
    },
  ],

  shuyao: [
    {
      band: "early",
      text: "*A faint chime of silver spirit bells drifts through your door before Shu Yao bows softly in the lamplight.* “If it please you, Sovereign, this one felt your breath settle into {realm}. The lanterns along the east walk burned warmer for a moment.”",
      thought: "Even a small climb from him feels steadier than the grandest vows I heard four centuries ago.",
    },
    {
      band: "early",
      text: "*Cool, pale fingers set a paper umbrella neatly beside your threshold out of the evening drizzle.* “Congratulations on {realm}. This one dislikes seeing the living catch a chill after great exertion.”",
      thought: "He spoke my full name when thanking me, and the rain sounded gentler afterwards.",
    },
    {
      band: "mid",
      text: "*Shu Yao drifts effortlessly past the screen, pausing a span from your sleeve with dry, quiet amusement.* “When you entered {realm}, three restless spirits in the valley stood to attention. Most irregular, and rather impressive, if it please you.”",
      thought: "Four hundred years of waiting made me cold, yet standing in his new warmth almost feels like breathing again.",
    },
    {
      band: "mid",
      text: "*A small silver bell tied with white silk rests atop your inkstone, chiming once at your touch.* “This one wrought a quiet charm for your {realm} crossing, Sovereign. Should the night grow too loud, ring it and I shall come.”",
      thought: "I never light lanterns casually, yet every flame in my corridor now leans toward his door.",
    },
    {
      band: "late",
      text: "*Every spirit lantern in the courtyard glows pure warm gold as Shu Yao lays her cool palm against your cheek.* “{realm}. Even the veil between dusk and dawn bowed when you rose, {name}. This one is very glad she waited long enough to witness it.”",
      thought: "Once I thought my story ended beneath a wedding veil, yet tonight I am standing beside a living sky.",
    },
    {
      band: "late",
      text: "*She inclines her veiled head with archaic grace, her whisper steady and fiercely tender.* “Heaven itself could not call you away tonight, Sovereign. If it please you, let this one borrow your warmth until morning.”",
      thought: "He kept every promise without making a spectacle of it, and my heart belongs wholly to the man he is.",
    },
  ],

  yanluo: [
    {
      band: "early",
      text: "*Yan Luo wipes his whetstone clean and gives a slow, judicial nod from the corridor shadow.* “{realm}, Sect Master. Sentence passed on your old limits: dismissed. Sound work.”",
      thought: "He rises without making a speech about virtue, which puts him leagues above every saint I have beheaded.",
    },
    {
      band: "early",
      text: "*A single cup of dark abyssal wine sits precisely centred on your study ledge.* “One cup only, for a clean crossing. Anything more and the ledger starts slanting.”",
      thought: "Orderly power is a rare sight; I find myself enjoying the arithmetic of his climb.",
    },
    {
      band: "mid",
      text: "*The headsman closes his black iron-bound register with a dry, unnerving chuckle.* “Felt {realm} hit the courtyard like a gavel, Sect Master. Three crooked magistrates in the valley probably felt their necks itch for no clear reason.”",
      thought: "Two centuries serving thrones taught me cynicism, yet standing counsel for his defence feels strangely clean.",
    },
    {
      band: "mid",
      flag: "ms_yanluo_4",
      text: "*Yan Luo steps into the lantern light resting one hand lightly on his hilt, his tone measured and grave.* “{realm} recorded, sworn brother. Should any righteous hypocrite appeal your ascent, I am happy to hear their case personally.”",
      thought: "He never treats me as mere steel, and I would carve through an army to keep his ledger balanced.",
    },
    {
      band: "late",
      text: "*He lifts his black cloak straight in the settling wind, offering the deepest bow a veteran executioner knows.* “{realm}. Final verdict: beyond the jurisdiction of petty heavens. It has been an honour keeping the record beside you.”",
      thought: "I spent three hundred years weighing sins, and tonight I watched a brother weigh the sky itself and find it light.",
    },
    {
      band: "late",
      flag: "ms_yanluo_4",
      text: "*Yan Luo pours two exact measures of abyssal blood-wine and slides one across the stone bench.* “No interruptions tonight; I finished sharpening early when the clouds split for {realm}. Drink, brother; we have a court to judge tomorrow.”",
      thought: "Rarely do I laugh out loud, yet watching fate lose its nerve at his feet almost tempts me.",
    },
  ],

  yemo: [
    {
      band: "early",
      text: "*An obsidian seal cracks open on a courier scroll smelling of black orchid incense.* “{realm} already, villain? We are mildly intrigued. Keep climbing before twelve centuries of boredom overtake Us again.”",
      thought: "Even his smaller steps carry the poise of someone who intends to overturn a palace.",
    },
    {
      band: "early",
      text: "*A velvet-wrapped envoy box from the Abyss yields a single gilded nail-guard and a languid epigram.* “A minor realm, worn with major arrogance. I approve. Do not disappoint me on the next climb.”",
      thought: "Already I slipped out of the imperial plural, and I suspect he noticed immediately.",
    },
    {
      band: "mid",
      text: "*A black-winged courier bird drops a gilded parchment straight onto your desk, ink still faintly warm.* “Our obsidian chandeliers chimed when you claimed {realm}. Several plotting dukes assumed I was angry and confessed on the spot. My compliments, villain.”",
      thought: "That marks another score on my ivory tablet, and I am beginning to look forward to filling it.",
    },
    {
      band: "mid",
      text: "*A formal Abyssal dispatch arrives sealed with black silk, hiding a wickedly private note underneath.* “{realm} makes you a far more interesting opponent. Come visit my throne when your little mountain calms; I will even dismiss the courtiers early.”",
      thought: "Twelve hundred years I ruled alone, never expecting to count the days until a rival bowed in my hall.",
    },
    {
      band: "late",
      text: "*A senior Abyssal emissary delivers a lacquered ivory tablet scored full to the very last line, tucked beside her letter.* “{realm}, {name}. Even twelve centuries on this throne never showed me a sky bow like that. Come claim what happens when the tablet is full.”",
      thought: "I pretended I did not know what I would offer at the final mark, yet my heart decided long ago.",
    },
    {
      band: "late",
      text: "*Black orchid petals spill from an imperial letter brushed in molten gold.* “We are officially out of dry epigrams. You climbed straight into {realm}, and this Empress is thoroughly, shamelessly delighted. Come to the Abyss tonight, as my equal.”",
      thought: "Let every hero and tribunal tremble; the only throne that matters now has room for two.",
    },
  ],

  shenyi: [
    {
      band: "early",
      text: "*Shen Yi straightens her ceremonial white sleeves and offers an exact, earnest salute.* “By the Pavilion's rites, this one acknowledges your entry into {realm}, Sect Master. Your aura remained remarkably clear throughout.”",
      thought: "He rose without forcing a single channel, which confirms everything my conscience suspected about him.",
    },
    {
      band: "early",
      text: "*A small porcelain dish of sweet cloud-pear sits neatly outside your door beside a straight-backed note.* “Rite twelve advises nourishment after cultivation progress. Please accept this, and... well done.”",
      thought: "I invented rite twelve ten minutes ago, yet my ears still burn writing it down.",
    },
    {
      band: "mid",
      text: "*She meets you by the stone cranes, her rigid composure cracking into quick, earnest warmth.* “When you reached {realm}, every crane on the terrace lifted its wings at once! Forgive the informality, Sect Master. That was genuinely marvellous.”",
      thought: "Every time I forget to be ceremonial around him, I feel mortified for two seconds and happier than I have ever been.",
    },
    {
      band: "mid",
      text: "*Shen Yi rests her sword hilt against her palm and steps half a pace closer than formal etiquette allows.* “{realm} carries heavy responsibility, yet I have watched how you wield your strength. Should you wish for an honest spar (or quiet company) this one is available.”",
      thought: "The Tribunal called purity a cage, whereas beside him my conscience finally feels like wings.",
    },
    {
      band: "late",
      text: "*Her silk hair-ribbon drifts loose in the clearing wind as she looks up at you with radiant honesty.* “{realm}, {name}... I prepared a formal tribute speech, and every word vanished the moment the clouds opened. I am simply so glad to stand beside you.”",
      thought: "Once I carried a sword bearing someone else's decree, and now I carry it freely for the man I chose.",
    },
    {
      band: "late",
      text: "*Shen Yi offers a crisp duel salute, then immediately catches your hand before finishing her apology.* “Forgive me. No, do not forgive me. You just stepped into {realm}, and tonight I would rather hold your hand than quote a single rite.”",
      thought: "If heaven itself convened a tribunal against him tonight, my blade would answer on his side.",
    },
  ],

  qingmo: [
    {
      band: "early",
      text: "*Qing Mo dips her fine brush and scribbles a dry footnote across the margin of your morning report.* “Strictly speaking, reaching {realm} ahead of schedule violates three established cultivation treatises. Do keep breaking the citations, Sect Master.”",
      thought: "Six centuries of dull annals, and now I actually look forward to grinding fresh ink every morning.",
    },
    {
      band: "early",
      text: "*A clean strip of archival mulberry paper lies beside your inkstone with one tiny lotus inked in the corner.* “The record suggests your meridians settled cleanly. Footnote: I expect a primary-source interview over tea tonight.”",
      thought: "Writing small annotations for him has become a thoroughly unprofessional habit I refuse to cure.",
    },
    {
      band: "mid",
      text: "*She sweeps into the courtyard holding an ancient inkstone, her aristocratic calm warmed by unmistakable amusement.* “{realm} caused my Binding Annals to turn two pages on their own. Quite rude of the parchment, though I cannot fault its taste.”",
      thought: "Even the chronicles recognise truth when they feel it, without a single elder dictating a word.",
    },
    {
      band: "mid",
      text: "*Qing Mo catches your wrist gently and inks a delicate lotus just above your cuff while you speak.* “Annotation for your {realm} crossing. Do not ask what it signifies; come argue with me past midnight and see if you can guess.”",
      thought: "Each time he climbs, my careful footnotes creep a little closer to confession.",
    },
    {
      band: "late",
      text: "*The Chronicler closes her massive volume with quiet reverence, her grey eyes luminous in the dusk.* “Six hundred years I wrote what dynasties demanded. Tonight I wrote your {realm} ascension in my own hand, {name}; not a single word coerced.”",
      thought: "History is not written by victors; tonight it was written by a man who asked me to tell the truth.",
    },
    {
      band: "late",
      text: "*She sets down her brush altogether and traces an uninked circle across your palm.* “Unrecorded, unfootnoted, and utterly beyond precedent. Stay with me tonight, Sovereign; the Annals can wait until morning.”",
      thought: "For the first time in six centuries, the finest thing in the room is something I will keep solely for myself.",
    },
  ],

  lingxiao: [
    {
      band: "early",
      text: "*Ling Xiao inclines his head with crisp parade-ground clarity as you cross the courtyard.* “Report: {realm} achieved without tremor in the outer wards. Disciplined execution, Sect Master.”",
      thought: "No spectacle and no wasted motion: the mark of a commander who knows what the field actually costs.",
    },
    {
      band: "early",
      text: "*A lacquered Go bowl sits ready on the stone table beside a brief, neat note.* “Congratulations on {realm}. Your new realm will not spare you from my rematch this evening. Again.”",
      thought: "He never lets me win out of courtesy, and his climb only makes the next board sharper.",
    },
    {
      band: "mid",
      text: "*The Grand Commander pauses by the cloud-banner pole, his formal expression softening into rare warmth.* “When {realm} settled across Cloudpeak, even the veterans stopped grumbling at dawn drills. You lead from the front; there is no higher honour.”",
      thought: "For a hundred and fifty years I obeyed without asking why; standing beside him taught me what honour actually looks like.",
    },
    {
      band: "mid",
      flag: "ms_lingxiao_4",
      text: "*Ling Xiao pours two clean cups of tea beside the Go board and gives a dry, understated nod.* “{realm}. I noticed the horizon shifted half a hair. Adequate field presence, sworn brother.”",
      thought: "Nobody ever catches my jokes except him, which makes drinking with him restful.",
    },
    {
      band: "late",
      flag: "ms_lingxiao_4",
      text: "*He stands beneath the scorched banner with both fists clasped in the oldest military salute of the Upper Court.* “{realm}. I watched cloud legions march for two centuries and never saw a single man steady the sky the way you just did, brother.”",
      thought: "I survived their sealed death-order to witness this night, and every scar along the way was worth it.",
    },
    {
      band: "late",
      flag: "ms_lingxiao_4",
      text: "*Ling Xiao places the first black stone calmly onto the star-point and smiles without restraint.* “Heaven heard your {realm} crossing, and the armies are quiet tonight. Sit, brother. Let us play the next game out to the very last stone.”",
      thought: "To march beside a leader who brings his soldiers home is the truest victory I have ever known.",
    },
  ],

  moqing: [
    {
      band: "early",
      text: "*Mo Qing taps two slow, amused beats on the terrace rail beneath his silk blindfold.* “Ah, {realm} already, young master. Three constellations had to shift their chairs just to make room. Marvellous manners.”",
      thought: "It used to be written in stone, yet watching him bend the sky out of shape feels like spring returning.",
    },
    {
      band: "early",
      text: "*A steaming pot of midnight tea awaits beside a wooden Go board set for blind play.* “A modest step for a nameless star, yet bright enough to keep an old oracle awake. Pour a cup and tell me how the wind tastes.”",
      thought: "Seven centuries of reading predictable pages, and now every evening brings a delightful surprise.",
    },
    {
      band: "mid",
      text: "*He lifts his face toward the clearing mountain air, smiling with serene mischief.* “{realm}. It was written that this peak would stay small and polite; clearly the stars did not consult you, young master.”",
      thought: "My blindfold came off for one nameless star, and that star is turning into a dawn.",
    },
    {
      band: "mid",
      flag: "ms_moqing_4",
      text: "*Two leisurely finger-taps sound against a folded star-chart tucked beside your tea saucer.* “Slow rhythm tonight, sworn brother: good news across the whole meridian. Your {realm} crossing just gave three smug diviners a dreadful headache.”",
      thought: "I am only human enough to enjoy watching prophecy stub its toe against his stride.",
    },
    {
      band: "late",
      flag: "ms_moqing_4",
      minTale: 3, text: "*Mo Qing removes his blindfold briefly to gaze up at the parted firmament, his smile quiet and profound.* “{realm}. There is a wide, bright space in the sky tonight where no scripture ever inked a line. Well climbed, brother.”",
      thought: "For seven hundred years I feared the last page, and now I see there is no last page at all.",
    },
    {
      band: "late",
      text: "*He raises a plain clay teacup toward the stars at the hour of the rat, chuckling warmly.* “Even the ancient astrolabes fell silent when you claimed {realm}, young master. Drink slowly tonight; the seasons belong to the living again.”",
      thought: "Standing sworn beneath a nameless star turned out to be the wisest gamble of my long life.",
    },
  ],

  huaqing: [
    {
      band: "early",
      text: "*A cloud-courier delivers a crisp ivory slip from the Upper Heavens bearing three dry lines.* “So you reached {realm}. Not entirely sluggish. Continue upward before the Tribunal bores me to tears.”",
      thought: "Three millennia on the Cloud Throne teach one to spot genuine steel before it leaves the furnace.",
    },
    {
      band: "early",
      text: "*A plain clay cup arrives in a gold-lined palace box alongside her economical script.* “Celestial nectar tastes better without flattery, and breakthroughs look better without boasting. Well done… marginally.”",
      thought: "He bows in my hall without a drop of sycophancy, which already places him above the entire court.",
    },
    {
      band: "mid",
      text: "*A sealed golden missive flutters down from a celestial crane carrying the faint chill of high clouds.* “My palace tea set rattled once at midday when you stepped into {realm}, villain. I did not spill a drop, though the Tribunal's envoys certainly did.”",
      thought: "Being proven right about a man is pleasant; watching my rivals panic over him is sublime.",
    },
    {
      band: "mid",
      text: "*An Upper Heavens envoy bows low, presenting a brief letter in her unmistakable, razor-clean hand.* “{realm} makes our next conversation considerably more interesting. Present yourself at the Cloud Palace once your sect settles; I have saved the partner's tea set.”",
      thought: "I never say plainly that I miss his company, yet he reads between my lines faster than any minister.",
    },
    {
      band: "late",
      text: "*A gold-sealed personal dispatch arrives without escort, its single ribbon knotted by the Empress's own hand.* “Three thousand years I held the Cloud Throne, and tonight its pillars answered your {realm} ascension, {name}. Come north. I will take the crown off for dinner.”",
      thought: "Never in three millennia did I imagine calling any man an equal, yet here he stands matching my horizon.",
    },
    {
      band: "late",
      text: "*A small silver ring, entirely unpoisoned, rests inside a folded celestial decree.* “You stepped into {realm} and left half the Upper Heavens speechless. Consider this your formal summons to my private pavilion; refuse at your peril.”",
      thought: "Let the gossips whisper over two thrones meeting at one gate; I have waited millennia for someone worth sharing the view.",
    },
  ],

  xinglan: [
    {
      band: "early",
      text: "*A crisp square of silver star-paper slips from a Starfall courier pouch, neat marginalia lining the edge.* “Page forty-two did not schedule {realm} until next autumn, villain. Sloppy pacing, yet somehow I cannot stop reading.”",
      thought: "For five centuries every line was predictable until he started scribbling outside the margins.",
    },
    {
      band: "early",
      needs: ["moqing"], text: "*An uncatalogued meteor shard arrives wrapped in pale silk with a sardonic little note.* “Small crossing, unexpected timing. You are ruining my reputation for finishing everyone's sentences.”",
      thought: "I caught myself smiling at a blank margin again, which Mo Qing must never hear about.",
    },
    {
      band: "mid",
      text: "*A starlight sending-talisman chimes above your desk, carrying her cool, bookish cadence from afar.* “When you entered {realm}, three future drafts smudged clean out of existence at Starfall Court. Impertinent, and rather thrilling. Keep going.”",
      thought: "Five hundred years frozen as someone else's prize, and one climb from him tears the binding loose.",
    },
    {
      band: "mid",
      text: "*A folded page torn straight from an astronomy notebook arrives by silver courier bird.* “I predicted the rain, the tides, and two envoys' lies today, yet I still missed the exact hour of your {realm} breakthrough. Visit Starfall soon so I can check your margins up close.”",
      thought: "I keep leaving openings in my letters hoping he will show up unannounced, just to surprise me again.",
    },
    {
      band: "late",
      text: "*Silver dust drifts off a handwritten letter from the Starfall Court, her usual cool irony hushed into startled wonder.* “{realm}, {name}. Tomorrow's page just turned completely blank before my eyes... and for the first time in five hundred years, I am not afraid of what comes next.”",
      thought: "A story with two authors has no predetermined ending, and I would not trade that blank page for all of heaven.",
    },
    {
      band: "late",
      text: "*A courier delivers a silver star-chart with a single bold circle drawn around Cloudpeak.* “Unforeseen, unedited, and impossible to put down. Come to my observatory once the sky stops ringing; I have a line I did not plan to say aloud.”",
      thought: "Heaven's Daughter used to hate every chapter she read, until she met the man rewriting the book beside her.",
    },
  ],

  chiyue: [
    {
      band: "early",
      text: "*A scorching crimson scroll drops onto your table from a breathless Abyssal raven, smelling of blood-moon ash.* “Hah! {realm} already, boy? Reminds me of the century you tripped over a dragon's tail and called it footwork. Carry on.”",
      thought: "Thirty thousand years since anyone made me laugh out loud, and he manages it from half a world away.",
    },
    {
      band: "early",
      text: "*A small black jade phial of forbidden dynasty-era spirit wine arrives by trembling demon courier.* “A sip for an early step. Don't crawl too slowly, boy; even an old rebel gets impatient waiting for a worthy rematch.”",
      thought: "Watching him rebuild what he once held is far more entertaining than tearing another hole in the sky.",
    },
    {
      band: "mid",
      needs: ["chilian"], text: "*A blood-red lacquer missive arrives sealed with claw-sharp wax, radiating ancient, decadent amusement.* “Felt {realm} hum all the way up at the Abyss rim, boy. Three Immortal Monarchs used to sweat for half that poise. Come up and call my bluff over wine soon.”",
      thought: "Chi Lian pretended not to care when the tremor passed her gorge, though I know my granddaughter better than that.",
    },
    {
      band: "mid",
      text: "*A single crimson feather lands beside an unhurried letter brushed in dark cinnabar ink.* “Oh, very nice. Crossing into {realm} made the old tear in the sky crackle like dry wood. Keep climbing, {name}; my scarlet throne gets dull without a decent argument.”",
      thought: "Outliving dynasties leaves a quiet ache, yet remembering his real name suddenly feels like a gift instead of a scar.",
    },
    {
      band: "late",
      text: "*An eclipse-marked courier chest arrives from the edge of the Abyss carrying an ancient wine vessel and bold, gleaming script.* “{realm}. There you are, boy; that is the breath that once made heaven lock its doors. Come sit at the edge of the sky with me tonight.”",
      thought: "Thirty thousand years of spite could not warm my throne, yet watching him rise back to the summit does.",
    },
    {
      band: "late",
      text: "*A crimson sending-seal flares softly above your desk, carrying her bone-dry purr across the firmament.* “Even the torn sky bowed when you claimed {realm}, {name}. Stop keeping an ancient matriarch waiting. Bring yourself up here so we can see what breaks next.”",
      thought: "Once I tried to tear into heaven alone; this time I have a partner standing right beside me at the rim.",
    },
  ],
};
