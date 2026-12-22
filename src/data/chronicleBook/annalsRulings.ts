// The Hall of the Sovereign's rulings, as the annals tell them (annals.ts, ReignAnnals.ruling).
// Key: `${petition id}:${ruling index}` (src/data/throne/petitions*.ts). Each entry stands alone: the case, the ruling,
// and what came of it. Unrest cases name no region (their region varies), so they speak of “a province”.
import type { ReignAnnals } from "./annals";

export const ANNALS_RULINGS: ReignAnnals["ruling"] = {
  // ── The Toad in the Ferry Shed (Bamboo Hollows) ──
  "aud_toad:0":
    "An old toad spirit from the Gorge’s steam vents, cut open by a peach-blossom hero and hidden in a ferryman’s shed in the Bamboo Hollows, asked you for his life, and you gave him sanctuary under Cloudpeak’s banner. He sold steamed buns by the ferry ever after, and when the hero came looking, the village pointed him the wrong way.",
  "aud_toad:1":
    "When a toad spirit of the Gorge, wounded by a wandering hero, was found hiding in a ferry shed in the Bamboo Hollows, you held him at your gate until the Gorge could vouch for him. He waited forty days in a guest cell and left with a clean name and a mild grudge.",
  "aud_toad:2":
    "You sheltered the old toad spirit a hero had cut open in the Bamboo Hollows, then sent him home through the Gorge’s steam vents as your eyes. His damp monthly letters reported the demoness’s moods, the hero’s movements and, at tedious length, the steam.",
  "aud_toad:3":
    "A toad spirit came to your hall from a ferry shed in the Bamboo Hollows with a hero’s sword cut across his back, and you drew the hero’s peach-blossom qi out of the wound and kept it. He lived, left at once, and told every vent in the Gorge that Cloudpeak ate heroes’ luck off its guests’ backs.",

  // ── Fog-Chill on the Road (Misty Thickets) ──
  "aud_fogchill:0":
    "The fog-chill rode the valley road through the Misty Thickets on the backs of pilgrims, and at the valley physician’s plea you shut the road with logs for a month. The chill burned itself out in three hamlets left on the wrong side of them, which did not soon forget it.",
  "aud_fogchill:1":
    "A village physician of the Misty Thickets brought word that the fog-chill was spreading along the valley road, and you sent Cloudpeak’s alchemists down with pills at the sect’s own cost. They came back coughing, then cured, then insufferable about it.",
  "aud_fogchill:2":
    "With the fog-chill loose on the valley road of the Misty Thickets, you brewed the cure at Cloudpeak and sold it through the inns at a fair price. The poor bought it on credit, and the credit was yours.",
  "aud_fogchill:3":
    "Told by an exhausted physician that the fog-chill was spreading through the hamlets of the Misty Thickets, you had them dosed with the forbidden dual-qi elixir. The chill was gone by dawn; the woodcutters sweated red for a week, and spoke of Cloudpeak’s medicine in lowered voices thereafter.",

  // ── The Boy Who Rowed the Knife (Blood-Lotus Marshes) ──
  "aud_lantern:0":
    "A lantern-keeper of the Blood-Lotus Marshes begged for her grandson, fifteen, who had rowed a stranger with a jade seal from above the clouds up to Cloudpeak’s cliff, and you pardoned him as used rather than guilty. Word went round the marsh that the Sovereign forgave the foolish, and several more fools came forward about other things.",
  "aud_lantern:1":
    "For rowing a stranger from above the clouds up the marsh channel to your cliff, a fifteen-year-old boatman of the Blood-Lotus Marshes was given a season on the gate wall, then sent home to his grandmother. He learned to tell an owl from a footstep, and she sent a lamp up to the gate every festival after.",
  "aud_lantern:2":
    "The boy of the Blood-Lotus Marshes who had rowed a stranger with a heavenly jade seal to your cliff was let go to row for anyone, on condition that he told you whom. Twice that year a jade seal from above the clouds crossed his palm, and twice its owner was met at the top of the cliff.",
  "aud_lantern:3":
    "When a lantern-keeper of the Blood-Lotus Marshes begged for her grandson, fifteen, who had rowed a stranger with a heavenly jade seal up to Cloudpeak’s cliff, you sent the boy home untouched and followed the seal instead, up past the clouds to the Tribunal clerk who had signed it. By the next moon his seat was empty and the boy’s oar hung over his door, and no boatman on that water took a stranger’s jade again.",

  // ── The Six-Fingered Amnesty (Misty Thickets) ──
  "aud_amnesty:0":
    "A bandit chief turned tea-house keeper brought thirty of his old band down from the Misty Thickets seeking an honest road, and you pardoned them all. Most stayed with their teapots; three drifted back into the fog by midsummer, and the valley road learned that mercy has a leak in it.",
  "aud_amnesty:1":
    "Thirty bandits came down out of the Misty Thickets behind their reformed chief, and you granted their pardon after a year’s labour clearing the old road. The road ran clear to the Azure Mist gate for the first time in a decade, and the men came out of it sunburnt and thoroughly sick of trees.",
  "aud_amnesty:2":
    "When thirty bandits of the Misty Thickets came down to seek the pardon their old chief had won, you swore them in as Cloudpeak’s road wardens, in your debt. By spring travellers on the valley road complained only of the tolls, which were very fair, and of the wardens, who were very polite.",
  "aud_amnesty:3":
    "Of the thirty bandits who came down from the Misty Thickets seeking pardon, your Justice found two whose names stood in red ink; you hanged those two at the crossroads and pardoned the rest. Their old chief served the hangman’s tea himself, and his hands only shook a little.",

  // ── The Ledger Under the Mountain (Cold-Iron Caverns) ──
  "aud_fangdebt:0":
    "The foreman of the quarry gangs under the Cold-Iron Caverns came to collect four months’ wages the Fang clan owed them, since the Fang debts were now yours, and you paid in full from Cloudpeak’s purse. Even the Fang clan sent a very small, very embarrassed letter of thanks.",
  "aud_fangdebt:1":
    "Owed four months’ wages by the Fang clan, whose debts you held, the quarry gangs of the Cold-Iron Caverns sent their foreman to you; you paid them, and took the Fang quarry for the debt. The foreman answered to your stewards afterwards, which he said was the same work with better tea.",
  "aud_fangdebt:2":
    "When the quarry gangs of the Cold-Iron Caverns came for the wages the Fang clan owed them, you lent Fang Yi the coin at interest of your own setting and made him pay them himself, in public. The miners cheered him, he thanked you, and the leash grew one link shorter.",
  "aud_fangdebt:3":
    "A quarry foreman of the Cold-Iron Caverns came to collect the Fang clan’s unpaid wages from you, with two hundred picks waiting politely outside the city, and you reminded him that men who threaten Cloudpeak are owed nothing. The deep seams gave more cold iron that season than any in living memory, and nobody sang.",

  // ── The Apprentice with Clean Hands (Ironback Ravine) ──
  "aud_forgespy:0":
    "A smith of Ironback Ravine hauled in his apprentice, caught copying the temper marks of Cloudpeak’s blades for Azure Peak, and you sent the young man home with his notes and a courteous letter in your own hand. The Alliance elders read it aloud twice, hunting for the insult, and could not find one.",
  "aud_forgespy:1":
    "For copying the temper marks off Cloudpeak’s blades at a forge in Ironback Ravine, a spy in apprentice’s clothes was sentenced to a year at his master’s bellows, under guard. He went home with no secret worth selling and a very good temper line on his own knife.",
  "aud_forgespy:2":
    "A spy caught at a smith’s forge in Ironback Ravine, copying Cloudpeak’s temper marks, had his hands broken at the anvil by your order and was sent home to Azure Peak to show them. Nobody else came to the ravine asking to learn the trade that year.",
  "aud_forgespy:3":
    "Shown a spy taken at a forge in Ironback Ravine with Azure Peak’s notes and a jade seal that was not Azure Peak’s, you fed him false temper marks and let him escape to both his masters. Azure Peak ruined a season of blades on them, the Tribunal paid for more, and your Spymaster filed the receipts from both.",

  // ── Fields the Cauldron Ate (Bamboo Hollows) ──
  "aud_withered:0":
    "Sixty families of the Sanctuary’s terraces, driven out when the fallen cauldron withered their fields, had broken ground by a stream in the Bamboo Hollows that the local hunters claimed, and you gave the farmers the stream and paid the hunters from the treasury. By autumn the banks were green with ginseng that had never heard of a cauldron.",
  "aud_withered:1":
    "Between sixty farming families fled from the Sanctuary’s withered terraces and the hunters of the Bamboo Hollows who claimed their stream, you drew a line of white stones: the farmers to plant, the hunters to keep their paths. Every dawn after, a farmer and a hunter argued over it and then shared breakfast, which was better than peace; it was a habit.",
  "aud_withered:2":
    "An elder of the Sanctuary’s ruined terraces brought sixty families to the Bamboo Hollows, where hunters disputed their new fields, and you settled them as tenants of Cloudpeak’s Mystic Herb Terrace. They grew grateful, skilled and entirely dependent, and the Sanctuary’s best herb lines climbed your stair every harvest.",
  "aud_withered:3":
    "Sixty farming families whose terraces the Sanctuary’s cauldron had eaten came begging land in the Bamboo Hollows; you sent them home under your banner and made the Sanctuary yield valleys of its own. The elders ceded two before the second cup of tea, and did not ask what would have happened after the third.",

  // ── A Dowry of Pearls, Returned (Blood-Lotus Marshes) ──
  "aud_pearls:0":
    "A fisherwoman’s daughter of the Blood-Lotus Marshes, widowed out of a hot-spring house of the Gorge, asked to keep her infant son from his grandmother, and you ruled the spring and the pearls the boy’s and his raising his mother’s. The Tang house sulked loudly in every bathhouse in the Gorge.",
  "aud_pearls:1":
    "A young widow of the Blood-Lotus Marshes, fighting her late husband’s family for her son, had her suit sent to the Gorge’s mistress under Cloudpeak’s recommendation. It came back word for word, with one clause added: the grandmother might visit on festival days and must bring sweets.",
  "aud_pearls:2":
    "A marsh widow’s quarrel with her late husband’s hot-spring family over her son ended, by your ruling, with the Tang keeping their spring for a handsome price and the widow climbing your stair with her child and her pearls. Cloudpeak would one day have a Tang heir who owed everything to you and nothing to the Tang.",
  "aud_pearls:3":
    "When a widow of the Blood-Lotus Marshes came to keep her son from her late husband’s family, you set Cloudpeak’s guards on the disputed hot spring, to hold it and its takings until the boy came of age. The grandmother called it theft; the cousin called it nothing at all, because nobody asked him.",

  // ── The Lamp Congregation (Blood-Lotus Marshes) ──
  "aud_b_lamps:0":
    "A wandering monk had gathered two hundred souls on a causeway of the Blood-Lotus Marshes to float lamps for the drowned and drink the ash, calling them the Sovereign’s Congregation; you blessed the lamps, forbade the ash and sent a physician. The monk went on to preach that you had wept for the drowned, which you let stand.",
  "aud_b_lamps:1":
    "You blessed the ash that a wandering monk’s congregation drank on the causeway of the Blood-Lotus Marshes, and let the Sovereign’s Congregation grow in your name. By midsummer it floated six hundred lamps, kept a shrine with your face on it, slightly too handsome, and sent its ledger up every new moon; the fevers you paid for quietly.",
  "aud_b_lamps:2":
    "Learning that a wandering monk had founded a Sovereign’s Congregation on a marsh causeway, where the faithful drank lamp ash, you had two hundred lamps tipped into the Blood-Lotus water and the monk tied to the lantern post until dawn. The causeway learned that the Sovereign’s name had an owner.",
  "aud_b_lamps:3":
    "A monk’s ash-drinking congregation on a causeway of the Blood-Lotus Marshes sought your blessing, and your Spymaster followed the ash instead, to the hot-spring family furnace that sold it by the sack. The family paid the causeway’s physicians for a year, and the appalled monk took a vow of silence that lasted nearly a whole afternoon.",

  // ── The Pill Charter (Blood-Lotus Marshes) ──
  "aud_b_charter:0":
    "Azure Peak’s envoy asked that Cloudpeak’s cheap pills in the markets of the Blood-Lotus Marshes be sold through the Alliance’s Pill Charter at the Charter’s price; you refused, and sold at cost from your own stalls with a physician at each. The Charter’s stalls sold mostly shade.",
  "aud_b_charter:1":
    "The Righteous Alliance’s envoy came to fold Cloudpeak’s pills into its three-hundred-year Pill Charter in the marsh markets, and you joined on your own terms: your price, their stalls, a tenth for the courtesy. He called it a fine compromise, then asked, very quietly, whether Azure Peak might buy a few for itself.",
  "aud_b_charter:2":
    "Asked by Azure Peak’s envoy to sell Cloudpeak’s pills through the Alliance’s Pill Charter in the marsh markets, you accepted with warm thanks and then bought up the Charter’s debts. By autumn the Alliance’s medicine in the Blood-Lotus Marshes was sold under a seal it still believed was its own.",
  "aud_b_charter:3":
    "To the Alliance’s demand that Cloudpeak’s pills keep to the Pill Charter’s price in the Blood-Lotus markets, you answered by underselling the Charter until its stalls closed one by one. Its envoy left the marsh with the stiff back of a man composing a much less polite letter.",

  // ── The Ninth Gallery (Cold-Iron Caverns) ──
  "aud_b_gallery:0":
    "Digging out a trapped shift in the Cold-Iron Caverns, the quarry gangs broke into a ninth gallery of golem heartstone that no charter named, and you gave it to them as a free company under Cloudpeak’s seal. The charter-holder’s protest was so long it needed its own porter.",
  "aud_b_gallery:1":
    "A ninth gallery of golem heartstone, found by the quarry gangs of the Cold-Iron Caverns and claimed by the Jade Metropolis merchant who held the charter, you split three ways: he dug, the gangs took a third, and Cloudpeak weighed every cart. Nobody liked it, which was how you knew it was fair.",
  "aud_b_gallery:2":
    "The quarry gangs of the Cold-Iron Caverns asked for the heartstone gallery they had dug by lamplight, and you let the charter-holder keep it, then quietly bought a third through his son. The gangs learned whose name to curse, and it was not yours.",
  "aud_b_gallery:3":
    "Over a ninth gallery of golem heartstone in the Cold-Iron Caverns, disputed between the gangs who dug it and the merchant who held the quarry charter, you ruled for neither and claimed it for Cloudpeak. The gangs dug it at Cloudpeak’s wage, and sang nothing while they did.",

  // ── Deserters in the Snow (Frostveil Steppe) ──
  "aud_b_deserters:0":
    "Forty of Frostveil’s wedding guard, unpaid all winter, had deserted the southern pass and were eating a herdswoman’s yaks on the Frostveil Steppe; you took them in, paid for every yak, and set them to guard the steppe roads. The herders called it the first quiet winter in years.",
  "aud_b_deserters:1":
    "A sergeant of Frostveil’s wedding guard pleaded for forty deserters sheltering on the Frostveil Steppe, and you sent them home under Cloudpeak’s word that no rope waited for them. Frostveil found it could pay their wages after all, now that someone was watching.",
  "aud_b_deserters:2":
    "Forty guardsmen who had walked off Frostveil’s southern pass after a winter unpaid had their arrears settled from Cloudpeak’s purse, and went back to their posts on the steppe as yours. Frostveil was grateful for the sudden loyalty of its southern pass, and did not ask whose it was.",
  "aud_b_deserters:3":
    "Forty unpaid deserters from Frostveil’s wedding guard, sheltering in a yak camp on the Frostveil Steppe, sent their sergeant to ask your mercy; you returned them in chains and sent Frostveil the bill for the yaks. The steppe camps stopped leaving their doors unbarred for strangers in sashes.",

  // ── The Unfinished Duel (Frostveil Steppe) ──
  "aud_b_wager:0":
    "The bookmaker who had taken Frostveil’s bets on the destined duel came to you when the losing lords refused to pay, and you ruled that a duel Heaven staged on rotten ice was no contest at all. Every stake went home, and he lost a fortune he had never quite had.",
  "aud_b_wager:1":
    "You ruled the duel on Frostveil’s frozen lake finished, at the plea of the bookmaker whose winnings half the lords of the steppe would not pay, and let the debts stand over ten years. He sent Cloudpeak a tithe of every instalment, each with a thank-you note in a very shaky hand.",
  "aud_b_wager:2":
    "A Frostveil lord called out the bookmaker who held his losing wager on the destined duel, to settle the debt by the sword, and you stood for the bookmaker on the ice. The lord walked off the frozen lake without his sword, and every outstanding debt in Frostveil was settled within the week, several of them early.",
  "aud_b_wager:3":
    "When the Frostveil lords who had bet their estates on the destined duel refused to pay, you bought the whole book from the bookmaker for a tenth of its worth. Nine lords of the steppe owed Cloudpeak their estates thereafter, and none could quite remember agreeing to it.",

  // ── Millet Left Standing (Ashen Blade Wastes) ──
  "aud_b_millet:0":
    "With every son taken by the war-god’s recruiters and the first frost ten days off, a widow of the Ashen Blade Wastes came to ask whether villains could reap; you sent three hundred Cloudpeak disciples to bring in the millet, and asked nothing. The villages scratched a crude Sovereign into the threshing floor, holding a very large sickle.",
  "aud_b_millet:1":
    "The villages at the edge of the Ashen Blade Wastes had lost their sons to the war-god’s recruiters and their harvest for want of hands, and you bought the legions’ spare grain to feed them through the winter. They ate; the millet fed the crows.",
  "aud_b_millet:2":
    "Asked by a widow of the Wastes’ edge villages to save a harvest the war-god’s recruiters had left without reapers, you brought it in with hired hands and kept a third in a Cloudpeak granary. The granary keeper was soon very well informed about everyone’s debts.",
  "aud_b_millet:3":
    "The war-god’s recruiters had taken every son from the villages at the edge of the Ashen Blade Wastes and left the millet standing, so you had the recruiters collected from three taverns and set them to reap it under guard. They were poor reapers and worse company, and the villages enjoyed watching them enormously.",

  // ── The War-Queen’s Surety (Ashen Blade Wastes) ──
  "aud_b_surety:0":
    "The War-Queen’s envoy came for a banner-lord’s son of fourteen, held at her camp as surety and now hiding on Cloudpeak’s side of the line in the Ashen Blade Wastes; you sent the boy home to his father and asked her to end the custom. She never answered, but the next surety to run was not chased.",
  "aud_b_surety:1":
    "A runaway surety, a banner-lord’s boy of fourteen hiding on Cloudpeak’s side of the line in the Ashen Blade Wastes, was returned to the War-Queen in irons, and his father’s banner billed for his keep. No banner-lord’s son ran again, and most of them stopped speaking above a whisper.",
  "aud_b_surety:2":
    "Asked by Feng Ling’s envoy to give back the runaway boy held as surety for the Ninth Banner, or else keep all twelve, you took all twelve as Cloudpeak’s honoured students. The banners of the Ashen Blade Wastes found it very hard, after that, to march anywhere Cloudpeak would dislike.",
  "aud_b_surety:3":
    "When the War-Queen sent to reclaim a runaway banner-lord’s son from the Ashen Blade Wastes, your Spymaster found that the boy had never run: his father’s men had carried him off, paid in Tribunal silver. You sent Feng Ling the coins, and she settled the Ninth Banner herself.",

  // ── The Feast of Unburied Banners (Ashen Blade Wastes) ──
  "aud_c_banners:0":
    "The old gravedigger of the Ashen Blade Wastes asked which host should walk first at the Feast of Unburied Banners, the War-Queen’s or the war-god’s old legions, and you had them walk together, each reading out the other side’s dead. There was one fistfight at the halfway well, and at dawn their lanterns floated out on the grey water together.",
  "aud_c_banners:1":
    "Both the War-Queen’s banners and the war-god’s old legions wished to walk their dead to the sea at the Feast of Unburied Banners, and you gave each its own night, with Cloudpeak’s guard on the road between. Nobody was hurt, and nobody was reconciled either.",
  "aud_c_banners:2":
    "At the Feast of Unburied Banners in the Ashen Blade Wastes, you marched two old enemies to the sea behind Cloudpeak’s banner, and had the gravediggers’ name rolls copied on the way. By the next moon every family of both legions was in your ledger.",
  "aud_c_banners:3":
    "Rather than choose which of two old enemies should walk first at the Feast of Unburied Banners, you forbade the feast and had the restless dead of the Ashen Blade Wastes sealed in their mounds. On the first night of the ninth moon nothing marched at all.",

  // ── The Slag Dam at Ember Town (Crimson Wyrm Trench) ──
  "aud_c_slagdam:0":
    "The slag wall holding a lake of magma above Ember Town in the Crimson Wyrm Trench had cracked from lip to root, and at its headwoman’s plea you rebuilt it in ashsteel at Cloudpeak’s cost. At midwinter the wyrm turned over again, and the wall did not notice.",
  "aud_c_slagdam:1":
    "When the slag dam above Ember Town in the Crimson Wyrm Trench cracked, you moved the town up the ledge and let the magma have the lower terraces. Nobody died, forty forges were lost, and nobody forgave the quartermasters.",
  "aud_c_slagdam:2":
    "The cracked slag dam above Ember Town, in the Crimson Wyrm Trench, was rebuilt at your word as a hollow wall whose forges ran on the lake’s heat, at a price Cloudpeak set. The town was safe and in your debt, and the War-Queen’s quartermasters, to their great annoyance, paid too.",
  "aud_c_slagdam:3":
    "A cracked slag dam in the Crimson Wyrm Trench hung a lake of magma over Ember Town, and you broke it downward and poured the lake into the wyrm nests instead. You took wyrm hearts by the cartload; the thing at the bottom woke for an hour and roared, and the monks of Furnace Ledge rang every bell they owned.",

  // ── The Cardinal’s Foundlings (Abyss Underways) ──
  "aud_c_foundlings:0":
    "Three hundred foundlings of Cardinal Yin’s abandoned legions, hiding in the silk galleries of the Abyss Underways with the Velvet court wanting their heads, asked leave to stop being what they had been raised for, and you pardoned them all and settled them as free men. The Underways learned that Cloudpeak forgave even the Cardinal’s children.",
  "aud_c_foundlings:1":
    "Of the three hundred foundling soldiers Cardinal Yin left behind in the Abyss Underways, you gave the eleven who had held knives in his coup to the Velvet court and pardoned the rest. The Abyss called it fair, which in the Abyss is the highest praise there is.",
  "aud_c_foundlings:2":
    "The Cardinal’s three hundred abandoned foundlings, hiding in the Abyss Underways from the Velvet court, were sworn into Cloudpeak’s host at your word, with his ciphers for their dowry. They drilled harder than anyone, and answered whom they served before the question ended.",
  "aud_c_foundlings:3":
    "Three hundred foundlings of the Cardinal’s broken legions begged a pardon from the silk galleries of the Abyss Underways, and you handed every one of them to the Velvet court’s headsmen. Nobody in the Underways spoke the Cardinal’s name again, or Cloudpeak’s above a whisper.",

  // ── Levied in Your Name (Abyss Underways) ──
  "aud_c_levy:0":
    "A silk-spinner of the Abyss Underways brought you a levy that had taken six hundred children for the climb to the Citadel under Cloudpeak’s seal, by an order you never gave; you sent every child home and climbed with the willing. Fewer spears went up the stair than your Marshal wanted, and every one of them had chosen to.",
  "aud_c_levy:1":
    "Six hundred children of the silk galleries in the Abyss Underways had been levied in your name by an order you never gave, and you kept those who wished to stay, at a soldier’s pay, and sent the rest home. A hundred and forty stayed, among them a spinner’s daughter who did so against her mother’s wishes and very much on purpose.",
  "aud_c_levy:2":
    "Shown a forged levy that had taken six hundred children from the silk galleries of the Abyss Underways under Cloudpeak’s seal, you let it stand and kept the recruiter’s guilt for later. His name waited, ready to be hung on the galleries’ wall the day they began to murmur.",
  "aud_c_levy:3":
    "A recruiter forged your seal to take six hundred children from the silk galleries of the Abyss Underways, and you hanged him at the gallery mouth for it and kept the levy anyway. The Underways learned in one morning that no one spoke in your name, and that your name still took their children.",

  // ── Hatchlings for the Stair (Crimson Wyrm Trench) ──
  "aud_c_drakes:0":
    "The War-Queen’s drake-masters offered to break a hundred wyrm hatchlings from the Crimson Wyrm Trench to the saddle for Cloudpeak’s climb to the Citadel, and you paid them. Twice that winter the bottom of the Trench glowed brighter than it should, and the scale-cutters climbed a little faster.",
  "aud_c_drakes:1":
    "Offered a hundred hatchlings from the nests of the Crimson Wyrm Trench to fly through the Citadel’s lightning, you left the nests alone and let Cloudpeak climb on its own feet. The Trench slept, and the Citadel was climbed the slow way, as it always had been.",
  "aud_c_drakes:2":
    "A lieutenant of the trench legions brought the drake-masters’ offer of wyrm hatchlings for the climb to the Citadel, and at an hour your Astrologer named you took only the eggs from the Crimson Wyrm Trench. The mother did not stir, and the first thing every drake saw was a Cloudpeak hammer.",
  "aud_c_drakes:3":
    "For the climb to the Citadel you took a hundred hatchlings from the nests of the Crimson Wyrm Trench by force, and let the mother come and ask. She rose halfway up the Trench, met your eyes across the dark, and went back down; every legion on the ledge has spoken softly since.",

  // ── The Astrologer Who Read Ahead (Thunder Roc Peaks) ──
  "aud_c_heretic:0":
    "A junior astrologer of the Starfall observatory, reading the sky aloud to the storm pilgrims of the Thunder Roc Peaks, had been named a heretic for charting the Script’s last page, and you sheltered her at Cloudpeak and let her go on reading. The Grand Astrologer’s protest was written so small that it took the Scripture Tower a week to read.",
  "aud_c_heretic:1":
    "The heretic astrologer whom the Grand Astrologer had ordered unread, for preaching the Script’s last page on the Thunder Roc Peaks, was sent home under Cloudpeak’s guarantee that she would keep her mind. He honoured it, to everyone’s surprise, and her charts were copied to Cloudpeak by a clerk who admired her.",
  "aud_c_heretic:2":
    "Given a heretic astrologer from the Thunder Roc Peaks, wanted by the Grand Astrologer for reading the Script’s last page in the stars, you built her an observatory on the ridge and sent him her charts a day late. He began, slowly, to look over his shoulder.",
  "aud_c_heretic:3":
    "When four star-wardens came down to the Thunder Roc Peaks to take a heretic astrologer home for unreading, you sent them back unread themselves, knowing their names and very little else. The Grand Astrologer studied them for a day, then declared her heresy a clerical error.",

  // ── The Sky-Riders’ Back Pay (Thunder Roc Peaks) ──
  "aud_c_skyriders:0":
    "With the Tribunal broken, its unpaid sky-riders on the Thunder Roc Peaks had begun robbing storm pilgrims, and when their captain came to you, you sent them home under safe conduct and opened the passes. The pilgrims climbed freely for the first time in three thousand years.",
  "aud_c_skyriders:1":
    "The Tribunal’s sky-riders, unpaid since its fall and turning to robbery on the Thunder Roc Peaks, sent their captain to the only power left that answered letters; you paid a year’s wages in an afternoon and took them into Cloudpeak’s service. The robber wings returned what they had taken, mostly.",
  "aud_c_skyriders:2":
    "You let the Tribunal’s masterless sky-riders keep the last ascent of the Thunder Roc Peaks, and collect the pilgrims’ toll there in your name. Every pilgrim paid Cloudpeak for the climb, and the riders had never been so well fed.",
  "aud_c_skyriders:3":
    "When the Tribunal’s abandoned sky-riders took to robbing pilgrims on the Thunder Roc Peaks, you hanged the two robber wings from their own roc perches, in their Tribunal colours, and paid the rest. No pilgrim on the Peaks was robbed again.",

  // ── The Patriarch’s Last Edict (Sea of Clouds) ──
  "aud_c_edict:0":
    "An elder of the cloud-island fisherfolk in the Sea of Clouds brought you Patriarch Cang’s edict granting their whale grounds to a Citadel house, sealed three days after the Patriarch had written his last, and you voided it. The piers came down plank by plank, and the whales sounded over their old grounds that night.",
  "aud_c_edict:1":
    "Patriarch Cang’s last edict, giving the cloud whales’ grounds in the Sea of Clouds to House Shangguan, was brought before you by the island elder it dispossessed; you let it stand and charged the house for Cloudpeak’s confirmation. The fisherfolk moved to thinner grounds, and stopped waving at Cloudpeak’s ships.",
  "aud_c_edict:2":
    "Shown a dead Patriarch’s suspect edict handing the fisherfolk’s whale grounds in the Sea of Clouds to a Citadel house, you had your Astrologer read the ink and named the forgers before the whole Citadel. Every great house quietly burned a drawer of edicts that night.",
  "aud_c_edict:3":
    "When a Citadel house drove piers into the fisherfolk’s whale grounds in the Sea of Clouds on the strength of a dead Patriarch’s edict, you threw the piers into the cloud sea, and their builders with them. The fisherfolk bowed very low thereafter whenever Cloudpeak’s ships passed.",

  // ── A Banner for Starfall Citadel (Ruins of the Starfall Court) ──
  "aud_c_citadel:0":
    "With the Echo hosts marching past its walls, the magistrate of Starfall Citadel, the lens-grinders’ city beneath the ruined Court, knelt with its keys, and you took them: the city flew Cloudpeak’s banner. By midsummer the best instruments in the heavens were made under your seal.",
  "aud_c_citadel:1":
    "Starfall Citadel, the city of lens-grinders beneath the ruins of the Starfall Court, offered you its keys against the Echo hosts, and you defended it at Cloudpeak’s cost and gave the keys back. The city kept its name, and renamed one small street after you without asking.",
  "aud_c_citadel:2":
    "You took the keys of Starfall Citadel when its magistrate offered them in the Echo war, and emptied its observatories into Cloudpeak’s vaults. The city survived under your banner, staring up at an empty sky through empty frames.",
  "aud_c_citadel:3":
    "Offered Starfall Citadel’s keys as the Echo hosts marched past its walls, you garrisoned the walls under no banner at all and left the question of whose city it was until the war was done. Both sides knew it would have to be answered.",

  // ── Drafts at the Gate (Nine-Heavens Relic Ruins) ──
  "aud_c_drafts:0":
    "Two hundred discarded drafts of forgotten Sons of Destiny, fleeing the Echo hosts out of the Nine-Heavens Relic Ruins, stood at your gate in the rain asking to be finished, and you opened it. By spring most had written themselves small, odd, finished lives as gardeners, clerks and very bad poets.",
  "aud_c_drafts:1":
    "Two hundred half-written Sons of Destiny, thrown away by the Script in the Nine-Heavens Relic Ruins and hunted by the Echo hosts, were sheltered outside your wall under your Justice’s lanterns. Two faded in the cold, and one, carrying a line of the Script meant to open the gate, was stopped at the wall by the light.",
  "aud_c_drafts:2":
    "To the two hundred fading drafts of forgotten heroes who came to your gate from the Nine-Heavens Relic Ruins, you gave, by your Astrologer’s art, names and stars that Heaven never wrote, and sent them back among the Echo hosts as yours. Every Echo camp afterwards had someone in it who answered to Cloudpeak.",
  "aud_c_drafts:3":
    "Two hundred unfinished Sons of Destiny came to your gate from the Nine-Heavens Relic Ruins asking to be finished, and you took what destiny was left in each before it faded, gently, the way one closes a book. They faded into the rain at once, and your fortune grew heavier by every story Heaven never bothered to finish.",

  // ── The Keepers’ Armfuls (Nine-Heavens Relic Ruins) ──
  "aud_c_keepers:0":
    "A grey keeper of the Library beyond the sky came down into the Nine-Heavens Relic Ruins with armfuls of living lives, bound and still being written, and you had each book returned to the person whose life it was. Most never opened theirs; the few who read the last page quietly changed it.",
  "aud_c_keepers:1":
    "The keepers of the Library beyond the sky brought you, out of the Nine-Heavens Relic Ruins, the bound books of living lives, and you sealed them beneath the Scripture Tower where no hand could open them. Nobody read a page, and everyone in the court knew exactly where the door was.",
  "aud_c_keepers:2":
    "Given the books of living lives that the Library’s keepers had carried down into the Nine-Heavens Relic Ruins, you shelved them at Cloudpeak and read the ones that mattered. That winter several great houses found that Cloudpeak already knew how their stories ended, and became remarkably agreeable.",
  "aud_c_keepers:3":
    "The books of living lives that the Library’s deserting keepers brought down into the Nine-Heavens Relic Ruins were burned, at your word, on the pagoda’s broken stair. Across the Provinces thousands woke one morning with no idea what happened next, and many of them panicked.",

  // ── The Wardens Who Took Off Their Lacquer (Unwritten Edge) ──
  "aud_c_wardens:0":
    "Forty Correction wardens of the Unwritten Edge had hung up their red lacquer at the last inn before the Desk and asked to be something else, and you struck their names from the rolls and let them choose. One became a cook, and one, after long thought, a gardener of unwritten blossoms.",
  "aud_c_wardens:1":
    "When forty Correction wardens at the Unwritten Edge laid down their red lacquer and asked to be something else, you had the warden rolls read aloud and judged each by what they had erased. Thirty-one were pardoned and nine set to restoring what they took; the innkeeper charged everyone for the soup.",
  "aud_c_wardens:2":
    "Forty Correction wardens who had shed their lacquer at the Unwritten Edge were set by your ruling to finishing its half-written mountains, in Cloudpeak grey instead of Heaven’s red. The mountains came out very orderly, with excellent margins, and every pass bore your seal.",
  "aud_c_wardens:3":
    "The Correction wardens of the Unwritten Edge asked to be something other than what they were written, and you gave them back their lacquer and sent them into the margins to erase for you. The Edge grew very quiet, and the things that used to be written there stopped being written at all.",

  // ── The Envoy’s Warrant (Righteous Alliance) ──
  "aud_al_warrant:0":
    "The Righteous Alliance sent Azure Peak’s envoy with a warrant for Hua Qian, the Blood-Lotus assassin whose marks four sect elders bore, and you refused and saw him out past the open doors of the Hall of Justice. His letter home was three lines long.",
  "aud_al_warrant:1":
    "Asked by the Righteous Alliance to surrender the Blood-Lotus assassin Hua Qian, you held her trial at Cloudpeak before its envoy and judged it yourself. She answered every question with the truth, which nobody in the hall was prepared for, and you ruled her sentence served in Cloudpeak’s service.",
  "aud_al_warrant:2":
    "When Azure Peak’s envoy brought the Alliance’s warrant for the assassin Hua Qian, you sent him home with tea and sympathy, and your Spymaster published in the Jade Metropolis which three elders had bought the marks they wore. The Alliance withdrew its warrant to discuss, at length, who had signed what.",
  "aud_al_warrant:3":
    "On the Righteous Alliance’s warrant, you handed Hua Qian, the Blood-Lotus assassin, to its envoy. On the fourth night she was back in the rafters of your study with the irons folded on your desk, and she did not speak to you for a month.",

  // ── The Ash-Vein Hamlet (Bamboo Hollows) ──
  "aud_al_hollow:0":
    "The Bamboo Sanctuary, through the Alliance’s envoy, demanded that the forty-one blood cultivators of Ash-Vein Hamlet in the Bamboo Hollows have their cultivation sealed, and you invited its elders to walk the hamlet under Cloudpeak’s escort instead. They were fed until they could barely stand, and their report called the hamlet “regrettably ordinary”.",
  "aud_al_hollow:1":
    "At the Alliance’s demand, Cloudpeak’s own physicians sealed the cultivation of the forty-one blood cultivators of Ash-Vein Hamlet, at the foot of your mountain in the Bamboo Hollows, as gently as it could be done, which was not very. The hamlet kept its homes, and the bamboo shoots stopped coming up the mountain.",
  "aud_al_hollow:2":
    "Asked by the Righteous Alliance to give up the blood cultivators of Ash-Vein Hamlet in the Bamboo Hollows, you swore the hamlet to Cloudpeak, answerable to Cloudpeak’s justice alone. The Sanctuary read your letter twice and did not reply, which was a reply.",
  "aud_al_hollow:3":
    "The Alliance’s envoy came for forty-one blood cultivators sheltering in Ash-Vein Hamlet in the Bamboo Hollows, and you sent him home with twelve of them as his honour guard. He reached the Sanctuary without a scratch, and that, everyone agreed, was the frightening part.",

  // ── The Righteous Tithe (Righteous Alliance) ──
  "aud_al_tithe:0":
    "The Conclave of the Righteous voted Cloudpeak a tithe of three thousand spirit stones a season and an inspector at its gate, on pain of being named a demonic sect, and you paid it and let him in. He counted disciples, wrote reports and was beaten at weiqi by the cook.",
  "aud_al_tithe:1":
    "To the Conclave’s demand for a tithe and an inspector at Cloudpeak’s gate, you answered by opening the gate and every book in the sect to any Alliance elder who would climb, unannounced. Four did, found nothing worth a tithe, and the demand was quietly tabled.",
  "aud_al_tithe:2":
    "When the Righteous Alliance demanded a tithe in a letter bound with iron, you paid the first instalment in marked stones, and your Spymaster followed them to the Blood-Lotus guild, in payment for a murder. You sent the Conclave the guild’s receipt, and neither the matter nor the tithe arose again.",
  "aud_al_tithe:3":
    "The Conclave of the Righteous demanded tribute and an inspector at your gate, and you melted its iron-bound letter into a black nail and sent it back for the Conclave’s door. It named Cloudpeak a demonic sect before every hall in the Nine Provinces, as promised; several of the halls did not repeat it.",

  // ── A Brother for Surety (Righteous Alliance) ──
  "aud_al_surety:0":
    "The Conclave asked for one of your sworn brothers, Lu Chen, to live at Azure Peak as surety for Cloudpeak’s conduct, and you sent him for one season, at his own asking, with an honour guard. Azure Peak sent him home with its thanks and, somewhat to its own surprise, its trust.",
  "aud_al_surety:1":
    "Asked to send your sworn brother Lu Chen to Azure Peak as the Alliance’s surety, you would agree only to an exchange. A sullen young swordswoman of Azure Peak sat at Cloudpeak’s table while he sat at theirs, and by midsummer she was writing home asking to stay.",
  "aud_al_surety:2":
    "The Righteous Alliance demanded your sworn brother Lu Chen as surety, and you agreed gladly, once it had returned the seven sureties it already held. It could produce two, and was soon too busy answering five grieving sects to remember Lu Chen.",
  "aud_al_surety:3":
    "When the Alliance demanded your sworn brother Lu Chen as surety for Cloudpeak’s conduct, you refused and kept its envoy as the Alliance’s surety instead. He was sent home thinner and politer after a season teaching your outer disciples Azure Peak’s first sword form, very correctly.",

  // ── The Conclave at the Stair (Bamboo Hollows) ──
  "aud_al_conclave:0":
    "With thirty sect banners camped in the Bamboo Hollows and a summons to kneel by the third dawn, you answered with a challenge: your Marshal against their champion, the loser’s banners furled. It was over in eleven exchanges, and the Conclave went home arguing about whose idea the march had been.",
  "aud_al_conclave:1":
    "The Conclave of the Righteous camped at the foot of your stair in the Bamboo Hollows and summoned you to kneel; you went down with a chair, a table and its own ledgers, and your Spymaster read them aloud to its banners until noon. Eleven banners went home before the reading ended, and the Grand Elder was not seen in public again.",
  "aud_al_conclave:2":
    "When thirty Alliance banners in the Bamboo Hollows summoned you to come down and renounce the demonic path, you went down alone and unarmed and sat on the bottom step until they sent someone to talk. By dusk there was a treaty, the Concord of Cloudpeak: no sect would march on another without a public hearing.",
  "aud_al_conclave:3":
    "Summoned to kneel before the Conclave camped in the Bamboo Hollows by the third dawn, you went down at the second and broke four thousand cultivators on their own banners. Nobody died who did not draw, and by noon the hollows were full of abandoned flags.",

  // ── The Empty Jade Chair (Righteous Alliance) ──
  "aud_al_chair:0":
    "With the Alliance’s Grand Elder in seclusion and thirty sects leaderless, their envoy laid the Conclave’s white jade seal at your feet, and you sent it back for them to choose a new Conclave, with Cloudpeak one voice among equals. After nine days of argument in the Bamboo Hollows they chose seven, slow, quarrelsome and entirely their own.",
  "aud_al_chair:1":
    "When the leaderless Righteous Alliance asked what Cloudpeak wished done with it, you named Envoy Lan Shouzheng its Grand Elder, sworn to open its annals to every sect. His first act was to read Azure Peak’s in the public square, Ash Creek and all.",
  "aud_al_chair:2":
    "The Righteous Alliance, its Grand Elder gone into seclusion, sent you the Conclave’s chairing seal, and you kept it: from that day Cloudpeak presided over the Alliance. It still called itself righteous; it simply took its instructions from you.",
  "aud_al_chair:3":
    "Handed the Conclave’s white jade seal by a leaderless Righteous Alliance, you broke it on the step and let each sect kneel to Cloudpeak alone. A handful refused and went east, beyond your reach, to preach against Cloudpeak for as long as anyone would listen.",

  // ── Knives on the Road (unrest) ──
  "aud_un_roads:0":
    "A caravan master came with a bandaged arm to report that bandits had made the salt roads of a restless province their own, and you sent Cloudpeak’s disciples to walk beside every cart at the sect’s cost. The bandits drifted elsewhere, and the price of salt fell by a third.",
  "aud_un_roads:1":
    "When bandits closed the salt roads of one of your unquiet provinces, you tolled the fords and paid road wardens from the toll. The caravans ran again; the poor walked the goat tracks rather than pay, and grumbled about Cloudpeak in the hills.",
  "aud_un_roads:2":
    "Told by a wounded caravan master that the bandits of a lawless province held Cloudpeak’s writ to stop at the treeline, you hired the strongest band to keep the others off the roads. The caravans passed unharmed and a little lighter, and nobody asked Black Kite what he skimmed.",
  "aud_un_roads:3":
    "The bandits of a lawless province no longer troubled to wear masks, a caravan master told you, and you had every one your wardens took hanged at the crossroads and left there. Caravans travelled by day afterwards, quickly, and did not look up.",

  // ── The Burned Tally House (unrest) ──
  "aud_un_tally:0":
    "A hill headman climbed your stair on a bad knee to confess that his farmers had burned the tally house when the assessors doubled the levy in Cloudpeak’s name, and you forgave the riot and the arrears and halved the levy for a year. The hills sent the honest half of the next harvest up the stair a week early.",
  "aud_un_tally:1":
    "Two hundred hill farmers had burned a tally house over a levy doubled in your name, and your Spymaster found whose name the second notch was in: the chief assessor’s and his brother-in-law’s. They were hanged in the ashes, and the honest levy came in on time from farmers who had watched.",
  "aud_un_tally:2":
    "The old headman who led his hill farmers to burn a tally house over a levy doubled in Cloudpeak’s name was pardoned with them, and made tally-keeper of his province, answerable to you. He was scrupulous, beloved and terrified of you.",
  "aud_un_tally:3":
    "Hill farmers burned a tally house and ran the assessors into the river over a doubled levy, and for it you had their ringleaders flogged in the ashes, their headman first, and the full levy gathered under Cloudpeak spears. Nobody burned anything again, and nobody sang at the harvest either.",

  // ── The Mouth of Mercy (unrest) ──
  "aud_un_mercy:0":
    "A girl of nine walked three days to tell you that the Mouth of Mercy sold charms against Heaven’s anger in her hungry province, and took a daughter from every house that could not pay; you freed the taken girls, scattered the Mouth and raised a free shrine in its place. Her sister tied the first ribbon on its gate.",
  "aud_un_mercy:1":
    "Told by a child of nine that the Mouth of Mercy took girls as brides for the sky from families who could not buy its charms, you had your Spymaster follow the charm money, to a courier with Velvet Abyss silver in his boots. The girls came home, and the chastened preachers sold charms with Cloudpeak’s seal on the back and carried every whisper to your Spymaster.",
  "aud_un_mercy:2":
    "The Mouth of Mercy sold charms in a famished province and took the daughters of those who could not pay, until a girl of nine walked to your hall about her sister; you had its preachers tried in the market square before the families they had robbed. The girls came home, and the charms burned in a heap that smelt, oddly, of cheap glue.",
  "aud_un_mercy:3":
    "When a nine-year-old girl came to tell you that the Mouth of Mercy had taken her sister as a bride for the sky, you burned its hall and nailed its charms to the town gate by the hundred. The girls came home, and the frightened found something nearer than Heaven to fear.",
};
