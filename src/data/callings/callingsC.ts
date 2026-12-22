import type { CallingLines } from "./types";

export const CALLINGS_C: Record<string, CallingLines> = {
  guwen: {
    invite: "Hm. The cauldron in the Alchemy Hall has gone cold, Brother, and so have your hands. Come and stir with me; I’ll take your pulse between batches.",
    walk: "Doctor’s orders, Brother: fresh air and a long road. Walk a few hundred li with me. I’ll bring the bad wine and my folio.",
    notes: [
      "The court wrote you a stack of notes after your breakthrough and you’ve left every one sealed. Unread letters are like unread symptoms, Brother. Open them.",
      "{realm}, Brother. Hm. Your court wrote to you, every one of them, and you haven’t opened a seal. That’s a fever I’ve seen before. The treatment is an hour and a chair.",
      "Your notes are gathering dust, Brother. I took the liberty of reading the outside of one. Shen Lian’s. It says ‘Read this first or else.’ I’d do as she says.",
    ],
    notice: {
      kills: "{n} beasts, Brother, by your own hand. I’ve stitched up fewer hunters in thirty years of practice. Let me see that sword arm before it starts complaining.",
      gathered: "{n} things gathered and carried home. Your back has written me a letter of complaint, Brother. I’ve prescribed a hot bath and a whole day off.",
      made: "{n} pieces of honest work. If I’d worked at that pace at twenty, Brother, my folio would be twice as thick and I’d never have slept.",
      level: "{skill} at {n}. Hm. I filled a whole folio to get that good, and you did it between saving the world. Insufferable, Brother.",
      ground: "The beasts of {place} have learned to fear you, every one. The world will call it slaughter. I’ve seen the villages it spared, Brother. Good medicine.",
    },
    log: "Your collection holds {n} pieces now. A physician keeps case notes; you keep trophies. I suspect yours are tidier than mine, Brother.",
    page: "{page}, every line filled. I’ve never finished a page of my folio without crossing something out. Hm. Show me how you managed it.",
    total: "I tallied your crafts like a dosage, twice to be safe: {n}. A strong pulse in every limb, Brother. Now mind you sleep as hard as you work.",
  },

  xuanji: {
    notes: [
      "Mm. Your court wrote such earnest notes after your breakthrough, young man, and you’ve let them go cold like a forgotten cup of tea. Read them. They meant every word.",
      "Mm. {realm}, young man, and the Sanctuary heard of it before your court heard from you. Their notes lie sealed. Read them with a warm cup. That is how letters like to be read.",
      "Xiu Yin writes that your notes lie unread and that she has arranged them into a formation. I fear for your desk, young man. Read them before she adds a second ring.",
    ],
    notice: {
      kills: "{n} beasts, young man. The Sanctuary hears of these things. I poured a cup for every hundred and ran out of tea. Do be careful out there.",
      gathered: "{n} harvests and hauls brought home. You gather like a squirrel before winter, young man. I find it rather endearing. Don’t tell anyone.",
      made: "{n} things from your own hands. Two centuries I’ve watched craftsmen hurry. You never hurry, young man. That is why your work is good.",
      level: "{skill} at {n}. Mm. It took me eighty years to learn patience like that. You seem to have arrived with it. How old are you, really?",
      ground: "Mm. The whole of {place} has learned your name, down to the smallest beast. I hear you walked those grounds like a gardener pulling weeds. Thorough, young man, and unhurried.",
    },
    log: "Some men collect grudges, young man. You collect keepsakes and cubs: {n} at last count. I know which shelf I’d rather dust.",
    page: "{page}, complete. A finished page is like a terrace in full leaf, young man. Sit and look at it a while before you start the next.",
    total: "Your crafts together reach {n}, young man. I’ll brew the good tea when you visit. We’ll see if you can sit still long enough to drink it.",
  },

  qinshuang: {
    invite: "Hey! There’s a new seam at the Spirit Vein and I’ve already scratched a tally on the wall. Bring a pick. Loser carries the ore. That’s you.",
    walk: "A race down the road! First to the next stele wins. …Fine, we can walk. Slowly. Together. Don’t make that face, it’s a long way!",
    notes: [
      "Everyone wrote you notes after your breakthrough and you haven’t opened a single one! I wrote one too. It isn’t soppy. Read it. Read it NOW.",
      "{realm}! Everyone wrote you! You read NOTHING! I wrote mine in one go and didn’t cross anything out because I don’t do soppy! Read it. It’s on top. I put it there.",
      "Your notes are still there. I checked. Twice. Not because of mine. Because it’s rude. Fine, because of mine. READ IT.",
    ],
    notice: {
      kills: "{n} kills on the hunting grounds? That’s more than all my duels! …That doesn’t count, beasts don’t fight fair. Fine, it counts. I’m catching up.",
      gathered: "{n} hauls! I keep a tally on the vein wall and you’re ahead. You’re AHEAD. That ends today. Pick, now.",
      made: "{n} things made? You’re brewing and hammering away while I’m still sharpening the same sabre. Make me something. Something that hits hard.",
      level: "{skill} at {n}?! I was going to beat you to it. I still might! …Fine. That was impressive. Don’t look so smug about it.",
      ground: "You cleared every creature of {place}! Without me! Next time take me along, or I’m challenging you to a rematch. Of the whole ground.",
    },
    log: "{n} treasures in that collection of yours! I started one too. It has four. They’re all the times I beat you, and two of them don’t count.",
    page: "{page}, all filled in! Show me. No, closer. Hm. Fine, it’s a good page. I’m still going to fill one faster.",
    total: "{n}! That’s all your crafts added up. I added mine up and I’m behind. Behind! Spar me tonight so I feel better. And don’t you dare let me win.",
  },

  yingxue: {
    invite: "Wind’s right. Fresh tracks in the woods past the Spirit Vein, this morning’s. Bring your snares, Big Cat. Quiet feet. I’ll point.",
    walk: "Long road west. Good for tracking. Better with company. Walk it with me, Big Cat. I set the pace. You carry the jerky.",
    notes: [
      "Smelled ink on your desk. Whole stack of notes from your court, sealed since the breakthrough. Read them, Big Cat. People waited on you for that.",
      "{realm}. Heard the court wrote you. Smelled the ink. Still sealed. Read them, Big Cat. Mine smells of pine. Easy to track.",
      "Your notes. Dust on top. Paw prints too, the kitchen cat’s. Read them, Big Cat, before she makes a nest.",
    ],
    notice: {
      kills: "{n} kills. Clean ones, mostly. I read the tracks you left. You hunt like a man who means to feed someone. Good. Right reason.",
      gathered: "{n} things carried home. Saw your cart. Ruts deep as a bear den. You forage like winter’s coming, Big Cat. It always is.",
      made: "{n} things made with those paws. Don’t know crafts. Know good work by the smell. Yours smells like it’ll last, Big Cat.",
      level: "{skill}, {n}. Heard the steward say it twice. Didn’t need to. Could smell the pride coming off you from the ridge, Big Cat.",
      ground: "Tracked and taken, all of {place}. Nothing left there I can teach you, Big Cat. Find us harder ground. I’ll bring the snares.",
    },
    log: "{n} trophies and trinkets in your collection. A hunter’s wall, that. Mine is one fang and a knot. Yours is better. Don’t gloat.",
    page: "{page}, every mark found. Took me seven winters to fill a page like that in my head. Took you less. Annoying. Proud of you.",
    total: "A total of {n}, all your crafts. Big Cat’s grown claws on every paw. Wind says you’ve earned a rest. Wind’s right, for once.",
  },

  yanfeiyan: {
    invite: "Noted, carry on, but carry an axe while you do it. The ironwood on the slopes by the Spirit Vein is ready, Brother. I’ve two buns and a felling plan.",
    walk: "Marched half a border once with nothing in my pack. Walk the road with me, Brother. Full rations this time, and only us counting the li.",
    notes: [
      "Brother. Your court sent you dispatches after the breakthrough and they’re still sealed. A general who won’t read his reports loses the war. Read them. Noted?",
      "{realm}, Brother. Noted. Your court sent dispatches. Unread. I’ve seen walls fall for less. Read them. Then we’ll eat.",
      "Brother. Your desk is a supply depot of unread reports. In my legion, the quartermaster would’ve wept. Read them. Mine’s a list of rations I’m proud of you for. Noted.",
    ],
    notice: {
      kills: "{n} beasts down. That’s meat for the line all winter, Brother. The world calls you a butcher. My men call you supper. I know which I trust.",
      gathered: "{n} loads hauled in. I’ve done the sums: that keeps eight hundred men warm and fed. Noted, carry on. Then sit down for once.",
      made: "You’ve turned out {n} things, Brother. In my old legion we’d have made a quartermaster of you and never let you near a battlefield.",
      level: "{skill} at {n}. Noted. My best sergeant took twenty years to master one trade. You’ve done it between saving kingdoms, Brother. Show-off.",
      ground: "{place}: all hostiles accounted for. A clean campaign, Brother, and not one loss on our side. I’ve sat through worse victory feasts. Let’s have one.",
    },
    log: "{n} pieces in your collection. Every one a little banner. I kept a list of my own once, Brother. Yours has the happier ending.",
    page: "{page}, complete. A muster roll with every name present. You don’t know what that sight does to an old marshal, Brother.",
    total: "All your crafts reckoned together: {n}. A lord who fells timber, cooks and fights. The men are starting to expect it of me. Thanks, Brother.",
  },

  lengshuang: {
    notes: [
      "The court wrote to you after your breakthrough, and We are told the notes lie unread. We do not permit sincere letters to gather frost. Read them. That is all.",
      "Word of {realm} reached Frostveil on the wind, and with it word that your court’s notes lie unread. We do not abide sincerity left out in the cold. Read them.",
      "We have written to you. So, We hear, has your court, and you have opened nothing. We will not ask twice. We are asking once. Read them.",
    ],
    notice: {
      kills: "Frostveil’s hunters would kneel for a tally of {n} beasts. We will not kneel. We will, however, take note. That is all.",
      gathered: "{n} gathered and brought in. We counted twice, to be certain. Adequate. More than adequate. The Jade Capital’s granaries never had so diligent a steward.",
      made: "{n} works from your hand. We keep a craftsman for every need and would trade three of them for you. Do not repeat that.",
      level: "{skill} at {n}. We were informed in council and did not smile. Our ministers believe otherwise. They are mistaken. That is all.",
      ground: "{place} yields to you, to the last beast. We have taken provinces with less thoroughness. We find it admirable, and faintly alarming.",
    },
    log: "Your collection numbers {n} pieces, we hear. Frostveil keeps its treasures under the ice, where no one looks at them. Yours are looked at. We would see it, in person, soon.",
    page: "{page}, complete. A finished ledger pleases Us more than a crown does. We are pleased. You may note the date.",
    total: "We are told the sum of your crafts is {n}. We would grant a subject a title for that. For you, an evening on the lake. Come.",
  },

  duguxue: {
    invite: "Bellows need a back. Artifact Forge, now. You pump, I hit things. Do it well and I’ll let you spar me after. Fair division.",
    walk: "The road. Long. Plenty on it to fight. Walk it with me. If nothing attacks us, we attack each other. Deal?",
    notes: [
      "Your court wrote you notes after the breakthrough. Still sealed. By the Tomb, even I read my letters. Then I burn them. Read yours.",
      "{realm}. Good. Court wrote you. You read nothing. Read them. Mine’s one line. Took me an hour.",
      "Your notes. Still sealed. I almost cut one open to check it wasn’t a challenge. It wasn’t. Read them.",
    ],
    notice: {
      kills: "{n} kills. Good number. Every one of them would have been somebody’s funeral if you hadn’t. Don’t let the gossips tell it differently.",
      gathered: "{n} hauls of stuff. Ore, logs, fish, whatever. Boring. But your arms got stronger. I noticed. Spar me.",
      made: "{n} things made. I made a few myself. Broke most of them. Yours don’t break. By the Tomb, I tested three.",
      level: "{skill} at {n}. Ha. You get good at everything. Unfair. Find something you’re bad at and let me watch.",
      ground: "Cleared {place} down to the last beast. Should’ve brought me. I’d have taken half. Probably more than half.",
    },
    log: "{n} pieces in that collection. Trophies. Good. A fighter should keep count. Mine is one sword and a grudge. Yours is prettier.",
    page: "{page}. Whole page, full. You don’t leave anything half done. I like that. In a blade. In a man.",
    total: "{n} across every craft, all told. Everything you touch, you master. My turn next. Arena wall, tonight. I’ll fight dirty.",
  },

  yanming: {
    invite: "Sovereign! The Artifact Forge is roaring and I’ve a billet at cherry-red begging for a second hammer. Apron on, sleeves up. Let me see those arms work.",
    walk: "Forge is banked and I’m sick of soot. Walk the road with me, Sovereign? A few hundred li of clean air. You can carry my bag. Ha!",
    notes: [
      "Your court’s notes from the breakthrough are still sealed on your desk, Sovereign. Steel left too long in the fire goes brittle. So do feelings. Go and read them.",
      "{realm}, Sovereign! The whole court’s been writing you like apprentices sending love to the master smith. Sealed, the lot! Ha! Read them. Mine’s the one with soot on it.",
      "Notes still cooling on your desk, Sovereign. Letters are like blades: they want handling before they rust. Go on. Mine’s the heavy one.",
    ],
    notice: {
      kills: "{n} beasts down? Ha! You must have dulled a dozen edges. Bring me that blade before anything else, Sovereign. I want to see what it’s been through.",
      gathered: "{n} things gathered! Your hands must be all calluses by now. In the right places this time? Come here and let me check. Ha!",
      made: "{n} things made, Sovereign. That’s a smith’s life in a single season. My father would have hired you. I’d have stolen you from him.",
      level: "{skill} at {n}! Ha! I knew those hands had it in them the first time I turned them over. Told you we’d fix that soft palm.",
      ground: "You finished {place}! Bring me their hides and fangs, Sovereign. I’ll make you something so fine the beasts would be proud of it.",
    },
    log: "{n} pieces in your collection! A proper smith keeps every first piece. You keep everything. Sentimental, Sovereign. I like it.",
    page: "{page}, every piece in place. Like a rack of blades without a crack among them. That’s the best sight I know, Sovereign. After cherry-red.",
    total: "Tallied your crafts on the forge slate, Sovereign: {n}. That’s a master’s count. I’d ring a bell for it. One that doesn’t crack.",
  },

  tieshan: {
    invite: "Good seam at the Spirit Vein, little brother. Knocked it twice. It holds. You swing, I clear. Stew after. Come.",
    walk: "Long road. Good for the legs. Walk it with me, little brother. I’ll carry the pot. You carry the talking.",
    notes: [
      "Court wrote you notes. After the breakthrough. Still sealed. They worked hard on those, little brother. Read them. I’ll make rice while you do.",
      "{realm}, little brother. Good. Court wrote. Sealed. Read them. Mine’s three words. I counted.",
      "Notes still on your desk. Rice is on. Read them while it cooks, little brother.",
    ],
    notice: {
      kills: "{n} beasts. Heard the count. Big number. You hold the wall out there. Good. Now come home and eat, little brother.",
      gathered: "{n} hauls. That’s a lot of carrying, little brother. Back sore? Sit. Stew’s ready. It’s always ready.",
      made: "{n} things made. Good hands, little brother. I made a pot once. Still use it. Yours will last like that.",
      level: "{skill}, {n}. Steady work. No shortcuts. That’s how you build a wall, little brother. I’m proud. Said it once. That’ll hold a while.",
      ground: "{place}. Every creature. Done. They’ll call it cruel. Folk there will sleep with the door open now. I know which is true.",
    },
    log: "{n} in your collection. Lot of keepsakes. Need a shelf? I’ll build one. Strong one. Knock twice, it holds.",
    page: "{page}. Whole page. Nothing missing. Like a good wall, little brother. Every stone in its place.",
    total: "Counted your crafts. Got {n}. Big number. Bigger than me, little brother. Not many things are. Eat something.",
  },

  fengling: {
    notes: [
      "Ha! Your court wrote you notes after the breakthrough and you’ve left them sealed? Even I read my dispatches, pretty one, and I spell like a drunk mule. Read them.",
      "{realm}! Ha! And your court wrote you a whole siege of letters, I hear, and you haven’t breached a single seal. Read them, pretty one. That’s an order from a queen. A fond one.",
      "My scouts tell me your notes lie sealed. My scouts are bored. Read them, pretty one, so I can send my scouts somewhere useful. Mine’s the one with the fist on the seal.",
    ],
    notice: {
      kills: "{n} kills! Ha! My twelve banners never managed that in a season. You’d make a terrible mercenary, pretty one. You’d keep winning and never ask for pay.",
      gathered: "{n} hauls brought in! You’d run a baggage train better than my quartermaster, pretty one. I’d steal you for it, if I hadn’t already.",
      made: "{n} things made with those pretty hands. Ha! Can any of them cook? No? Then the War-Queen still wins one contest.",
      level: "{skill} at {n}! The banners would carry you on their shields for that. I’ll settle for carrying you off. Ha!",
      ground: "{place}, put down beast by beast. That’s a campaign, pretty one, not a hunt. I’d give you a banner of your own if you’d carry red.",
    },
    log: "You’ve gathered {n} pieces! I keep a ledger too. Mine is the names of the dead. Yours is better. Keep it growing, my warlord.",
    page: "{page}, a full page! That’s a banner on every tower. Ha! I’d toast it in chilli oil, if you could stand the heat.",
    total: "Your crafts all told: {n}. Ha! A warlord who can do everything. Come to the Wastes and I’ll find you something new to lose at.",
  },
};
