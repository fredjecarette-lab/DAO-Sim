// Callings (game/callings.ts) for Mei Ying, Shu Yao, Yan Luo, Empress Ye Mo, Shen Yi, Qing Mo, Ling Xiao, Mo Qing,
// Empress Hua Qing, Saintess Xing Lan and Matriarch Chi Yue. The realm sovereigns (Ye Mo, Hua Qing, Xing Lan, Chi Yue)
// stay in their realms: no invite, no walk.
import type { CallingLines } from "./types";

export const CALLINGS_D: Record<string, CallingLines> = {
  // Fox illusionist: “darling”, “darling liar”, “little villain”.
  meiying: {
    invite: "Darling liar, the slopes below the Spirit Vein are thick with moonbells, and I refuse to kneel in the mud alone. Bring a basket. Bring your clever hands.",
    walk: "The long road, every li of it, little villain. I’ll hang fox-fire lanterns all the way down, and you’ll pretend you can’t tell which ones are real.",
    notes: [
      "Your court left you notes after the breakthrough, darling, and you haven’t opened one. I have. Three are sweet, one is jealous. Guess which one I wrote.",
      "{realm}, darling liar, and your court wrote you such earnest little notes. Sealed. I’ve replaced none of them with illusions. Probably. Read them and find out.",
      "Your notes are still sealed, little villain. One of them is mine in someone else’s handwriting. Read them all to find it. Then come and tell me which.",
    ],
    notice: {
      kills: "{n} beasts fallen on the hunting grounds, little villain. The hunters who burned my warren never managed half that. I find I like you more for it.",
      gathered: "{n} roots, stones and fish carried home, and not one of them an illusion. Do you know how dull honesty looks on you, darling? Terribly attractive.",
      made: "{n} things made by those hands. Pills, blades, little paper charms. Make me something next, darling liar, and don’t tell me where the trick is.",
      level: "{skill} at {n}? Darling, I spent nine hundred years perfecting deceit, and you did that in a season. Teach me something honest. Slowly.",
      ground: "Every creature of {place}, mastered. The foxes there will tell stories about you for a century, little villain. I’ll make sure they’re flattering.",
    },
    log: "{n} entries in your little trophy book. I counted twice and stole none of them. Darling, that is the most restraint I’ve shown in nine centuries.",
    page: "{page}, every line filled in. You collect things like a fox, darling, but you keep them like a man who means it.",
    total: "All your crafts together come to {n}, and you still walk straight through my illusions to fetch tea. Some things no cultivation will fix. Good.",
  },

  // Ghost bride: “this one”, “Sovereign”, “if it please you”.
  shuyao: {
    invite: "If it please you, Sovereign, the pond by the Spirit Kitchen lies very still tonight. This one has hung a lantern over the water. The fish are waiting, and so is she.",
    walk: "This one has walked roads alone for four hundred years, Sovereign. If it please you, walk one with her, li by li. She will carry the lantern.",
    notes: [
      "Sovereign, the court’s notes from your breakthrough lie unopened. This one kept unread letters for four centuries. Do not let theirs go cold; the living wait badly.",
      "{realm}, Sovereign. This one lit a lantern by your notes so they would not sit in the dark. They are still sealed. If it please you, read them. The living write so warmly.",
      "This one has read nothing; she only watched your notes all night. Ghosts are good at waiting. Letters are not. Read them, Sovereign. Hers is the pale one.",
    ],
    notice: {
      kills: "{n} beasts sent on before their time, Sovereign. This one lit no lanterns for them; they came hunting you first. The dead understand that.",
      gathered: "{n} things gathered by your hand, Sovereign. Ore, roots, fish from cold water. This one counted with you, quietly, from the next room. Forgive her.",
      made: "{n} things made, Sovereign. This one once made only lanterns, and a wedding robe never worn. Your works are better kept.",
      level: "{skill} has reached {n} under your hand. In this one’s father’s workshop it would have earned a lantern at the gate. If it please you, she has hung one.",
      ground: "{place} lies quiet now, Sovereign. Every creature there has learned your name. This one walked it after, and none of the lost spoke ill of you.",
    },
    log: "Your record holds {n} entries, Sovereign. This one keeps her own in the locked room. It holds fewer trophies and rather more fox lanterns. Unrelated.",
    page: "{page} is whole, Sovereign. A full page, no names missing. This one is fond of a record where no one is forgotten.",
    total: "Your cultivation stands at {n} in all, Sovereign. The world calls it a demon’s greed. This one calls it a lamp that does not go out.",
  },

  // Abyssal executioner: “Sect Master”, “Brother”; the ledger, verdicts, dry wit.
  yanluo: {
    invite: "Sect Master. The woods past the Spirit Vein are full of fat game and lazy snares. I have a knot to teach you and a verdict pending on supper.",
    walk: "The roads beyond the gate, Sect Master. A great many li, few witnesses. I would walk them with you. Bring the wine; I’ll bring the ledger and leave it shut.",
    notes: [
      "Your court wrote you notes after the breakthrough, Brother. Unread, every one. In my old court that was contempt. Read them before I am obliged to enter a judgement.",
      "{realm}, Brother. The court submitted its notes. You have not reviewed them. In my old court, unreviewed petitions rotted on the bench. Read them. I shall defer judgement until dusk.",
      "Your notes, Sect Master. Sealed. I have entered your silence in the ledger under ‘pending’. Read them, and I shall strike the entry. Mine is short and inadmissible.",
    ],
    notice: {
      kills: "{n} beasts fallen to your hand. I have entered every one: clean kills, no cruelty, no waste. The ledger finds you innocent, which is unusual.",
      gathered: "{n} things gathered and hauled home. Honest labour, Sect Master. I have recorded it under ‘Kept’. That column grows faster than I expected.",
      made: "{n} things forged, brewed and brushed. For a man the world calls a villain, you build a great deal. I have noted the contradiction for the appeal.",
      level: "{skill}, at {n}. Two hundred years I judged men by their hands. Yours would be acquitted. Do not let it go to your head, Brother.",
      ground: "{place}, every beast mastered. Due process, Sect Master: you tried each one fairly. The grounds are cleared and this session is adjourned.",
    },
    log: "Your collection holds {n} pieces. My ledger holds the names of the condemned. Yours is the better book, Brother. I may borrow the format.",
    page: "{page}: complete. Every line filled, nothing forged. I audited it twice and found no fault, Brother. I am disappointed and impressed in equal measure.",
    total: "All your crafts together come to {n}. The Tribunal would call it a dangerous accumulation of power. I call it evidence for the defence. Carry on, Sect Master.",
  },

  // Velvet Abyss empress (sovereign): the royal “We”, “villain”, “darling”, the ivory tablet.
  yemo: {
    notes: [
      "Your court wrote to you after the breakthrough, villain, and you have read none of it. We read Our petitions within the hour. Go and be adored properly.",
      "{realm}. We are told your court wrote you sonnets and that you have read none. We do not write sonnets. We wrote you a sentence. Read it, villain. It is a long sentence.",
      "Our spies say your notes lie sealed. Our spies are never wrong, which is why We keep them. Read them, villain. Ours is in black ink, as it should be.",
    ],
    notice: {
      kills: "{n} beasts fallen to you. Cardinal Yin’s little heroes would weep. We are not weeping, villain. We are amused, which is far rarer.",
      gathered: "{n} things gathered with your own hands, like a peasant. We find it absurd. We have also scored a mark on the ivory tablet. Do not ask.",
      made: "{n} things made. Our artisans make a dozen trinkets a year and expect titles for it. You will make Us something next, darling. That was a command.",
      level: "{skill} at {n}. We are told it takes a mortal lifetime. You managed it between Our letters. Come and be insufferable about it in person.",
      ground: "{place} bows to you, every creature of it. My Abyss took a century to kneel. Yours took a season. We are impressed, villain, and annoyed.",
    },
    log: "{n} treasures in your collection. Our treasury holds more, but none of it was taken with such manners. We approve. Briefly.",
    page: "{page}, complete. A whole page, villain. My ivory tablet is nearly full as well. We shall see which of us finishes first.",
    total: "Your crafts together stand at {n}. We dismissed three courtiers today for being dull. You remain undismissed. Consider it a coronation, darling.",
  },

  // Sword fairy: “this one”, “Sect Master”, formal and earnest, apologises.
  shenyi: {
    invite: "Sect Master. This one has practised the easy flick forty times beside the Spirit Kitchen’s pond. By your leave, come and judge it. The carp are rising.",
    walk: "By the rites, a journey should have a witness. This one requests to walk the road beside you, Sect Master. Every li. She will keep pace.",
    notes: [
      "Sect Master, the court’s notes from your breakthrough are still sealed. At the Pavilion an unread report was a breach. This one will not report you. Read them. Please.",
      "{realm}, Sect Master. By the rites, this one must report that your court’s notes are still sealed. This one has reported it. Now this one asks. Read them. Please.",
      "Sect Master, your notes. This one has written hers three times, by the rites, and once not by any rite at all. That one is on top. Read it first.",
    ],
    notice: {
      kills: "{n} beasts fallen to your blade, and the Tribunal still names you a demon. This one has reviewed the record. Each was a fair duel.",
      gathered: "{n} things gathered, Sect Master. This one tried to keep the tally with you and lost count at three hundred. This one apologises. It was a great many fish.",
      made: "{n} things made by your hands. The Tribunal taught this one to judge works. This one judges yours… good. Very good. She has no better word.",
      level: "{skill} has reached {n}. At the Sword Pavilion they would have rung the great bell. This one has no bell, so she bows instead. Deeply.",
      ground: "Every creature of {place} has fallen to you, Sect Master. The cranes there will be relieved. This one is… proud. Is that permitted?",
    },
    log: "Your collection holds {n} pieces. This one has studied every one of them twice. The Pavilion’s archives were never so interesting.",
    page: "{page}: complete. This one formally commends you, Sect Master. She also wished to say something less formal. She will say it later.",
    total: "Your crafts together stand at {n}. This one has measured herself against it, Sect Master, and requests a rematch. At fishing. Tomorrow.",
  },

  // Upper Court chronicler: “Strictly speaking”, footnotes, annotations, “Sect Master”.
  qingmo: {
    invite: "Strictly speaking, the Talisman Workshop is quiet tonight and my brush is idle. Unacceptable, Sect Master. Come and let me correct your stroke order in person.",
    walk: "The roads below Cloudpeak are uncharted in my Annals, Sect Master. Walk them with me and I shall record every li, with footnotes. Several will be about you.",
    notes: [
      "Your court’s notes from the breakthrough lie unread, Sect Master. As a chronicler I find that physically painful. Read them, or I shall annotate them aloud.",
      "{realm}. Strictly speaking, it is a historic moment, and your court recorded it in forty notes. Unread. I shall annotate them myself if you do not. Footnotes. Many.",
      "Your notes are still sealed, Sect Master. History will not forgive a man who left his own archive unread. Nor will I. Mine is the one with the margin notes.",
    ],
    notice: {
      kills: "{n} beasts, Sect Master. The Tribunal’s version says you slaughter them for sport. My Annals say otherwise. Mine are correct.",
      gathered: "{n} things gathered. I entered it in the Annals and the ink did not crawl once. You are becoming legible, Sect Master. Alarming.",
      made: "{n} things made by your hand. History remembers conquerors and forgets makers. Strictly speaking, I intend to correct that, beginning with you.",
      level: "{skill} at {n}. I have written it into the Annals in my best hand. Strictly speaking, it deserves a chapter. You shall have a footnote.",
      ground: "Every creature of {place}, mastered. I have redrawn that map in my Annals. The region now bears your name, quite small, in the corner.",
    },
    log: "{n} pieces in your collection. A respectable archive, Sect Master. Your cataloguing, however, needs work. I have opinions. I have brought them.",
    page: "{page}: a complete page. No gaps, no room left for corrections. I approve, Sect Master. Strictly speaking, I am rather moved.",
    total: "All your crafts together come to {n}. The Upper Court’s Annals have no column wide enough for that. I have ruled a new one, Sect Master. It is very wide.",
  },

  // Defected marshal: reports, “Brother”, “Sect Master”, “Report ends.”
  lingxiao: {
    invite: "Report: the Artifact Forge is hot and the anvil is idle. That is a waste of good coal, Brother. I will take the bellows. You take the hammer.",
    walk: "Request leave to march the roads with you, Brother. Many li, no orders, no Tribunal. I am told men do this for pleasure. I would like to find out.",
    notes: [
      "Sect Master. Your court filed notes after the breakthrough. All unread. In the Legions, unread dispatches lost battles. Read yours. Report ends.",
      "{realm}. Report: the court has filed notes. Status: unread. Recommendation: read them. Brother, that last part is not a recommendation.",
      "Report: your desk is under siege by correspondence. Relief has not arrived. You are the relief, Brother. Read them. Mine is in the field format.",
    ],
    notice: {
      kills: "Report: {n} enemies fallen on the hunting grounds. No losses on our side. The Tribunal’s legions never kept such a record. Well fought, Brother.",
      gathered: "{n} loads of supply brought in, Sect Master. I have seen sieges lost for want of half that. A quartermaster would weep. Well provisioned.",
      made: "{n} things made at your anvil and your desk. I signed for forty thousand weapons once and never watched one made. I have watched yours.",
      level: "{skill} at {n}. In the Legions that rank came with a banner. You have no banner, Brother. I will have one made. Do not argue.",
      ground: "{place} is taken. Every creature mastered, the ground held. A clean campaign, Brother. I would have marched under you on any side.",
    },
    log: "Report: your collection stands at {n} pieces. Inventory sound, nothing missing. I checked. Twice. Old habit.",
    page: "{page}: complete. Full muster, every name answered. It is a good feeling, Brother. I had forgotten it.",
    total: "All crafts combined: {n}. I have served marshals with less. I serve none now. I stand beside you instead. Report ends.",
  },

  // Blindfolded star-oracle: “young master”, tea, plum wine, the stars.
  moqing: {
    invite: "Young master, the cauldron in the Alchemy Hall has been humming a little sadly all morning. Come and listen with me. I suspect it only wants your fire.",
    walk: "Young master, the stars over the long road shift with every li. I cannot see them, but I hear them well enough. Walk with me and tell me where they fall.",
    notes: [
      "Young master, your court wrote notes after the breakthrough and you have not read one. I foresaw that. I also foresee you reading them now. Please prove me right.",
      "{realm}, young master. I saw it coming, of course. I did not see you leaving your court’s notes sealed for a week. Read them, so I can go back to being right.",
      "Young master, your notes are still sealed. The stars say you will read them. The stars are patient. I am old. Please.",
    ],
    notice: {
      kills: "{n} beasts fallen to you, young master. The Script wrote a far bloodier villain than you. You keep failing to be him. I find it delightful.",
      gathered: "{n} things gathered. I hear them every evening, young master: the creak of the basket, the clink of ore. A good sound. An honest sky.",
      made: "{n} things made, young master. In my century of silence I made only predictions. Yours are far more useful, and none of them crack.",
      level: "{skill} at {n}. I read that in the stars some while ago, young master, and said nothing. It is much finer to hear it from you.",
      ground: "Every creature of {place}, mastered. The constellation over that ground used to point at a hero, young master. Tonight it points at you.",
    },
    log: "{n} treasures in your collection, young master. A whole archive of things the Script never wrote for you. I shall pour the plum wine.",
    page: "{page}, a full page. I ran my fingers down it, young master. Not one gap. A man who finishes things. The stars never predicted that.",
    total: "Your crafts together come to {n}, young master. The last disciples kept a name for you through ten thousand years. I think they would be very proud.",
  },

  // Empress of the Upper Heavens (sovereign): “villain”, says what she will do, “not a request”.
  huaqing: {
    notes: [
      "Your court left notes after your breakthrough, villain, and you’ve ignored every one. I read my ministers’ within the hour. Read theirs. That was not a request.",
      "{realm}, villain. The Upper Realm heard of it before you read a word your court wrote. That is backwards. Read them. I wrote to you as well. I do not write often.",
      "Your notes lie sealed, I am told, while you play at being busy. I governed three thousand years and read every petition. Read yours. Then read mine twice.",
    ],
    notice: {
      kills: "{n} beasts fallen to you. Patriarch Cang has sent heroes to do half that and lost them. I keep a tally of his embarrassments. You are most of it.",
      gathered: "{n} things gathered. Plants and stones do not flatter, villain, and neither do I. It is a good number. Keep my row weeded.",
      made: "{n} things made. In three thousand years my court has made treaties, wars and widows. You make pills and swords. I find I prefer it.",
      level: "{skill} at {n}. My heralds would cry it through the Cloud Palace. I shan’t. I’ll simply remember it, villain, which costs me more.",
      ground: "Every creature of {place}, mastered. I have conquered provinces with less discipline. Should you ever want a throne, don’t. Mine is work enough for two.",
    },
    log: "Your collection holds {n} pieces. The Cloud Palace treasury holds more, but nothing in it was won honestly. Yours is the better vault.",
    page: "{page}, complete. I like a finished thing, villain. In my court nothing is ever finished. Do it again, and I shall come and watch.",
    total: "All your crafts together: {n}. Few have impressed me twice in three thousand years on the Cloud Throne. You are well past twenty. Stop counting; I have.",
  },

  // Daughter of Destiny who reads the Script (sovereign): reads ahead, likes being wrong.
  xinglan: {
    notes: [
      "Your court’s notes are still unread. I know what they say; I’ve read ahead. Read them anyway. Some lines are better in your own voice.",
      "{realm}. I read ahead: your court’s notes say they love you, in forty different ways, badly spelled. Read them anyway. I want to see your face when you do.",
      "Your notes are still unread. In every version of tonight I can see, you open them eventually. Make it this version. I’ve grown fond of it.",
    ],
    notice: {
      kills: "{n} beasts. The Script had you burning villages by now. Instead it’s boars and spirit wolves. I keep reading the page and laughing.",
      gathered: "{n} things gathered, and not one of them on the page. The Script lists a hero’s every herb. Yours it never bothered with. Good. They’re yours.",
      made: "{n} things made. Heaven’s Script never once wrote you making anything. It wrote you breaking things. I like this version better.",
      level: "{skill} at {n}. I didn’t see that coming. That’s twice this month. I’m beginning to enjoy being wrong about you.",
      ground: "Every creature of {place}, mastered. The Script had a hero clearing that ground in chapter nine. You got there first. He’ll need a new chapter.",
    },
    log: "{n} treasures in your collection, every one unwritten. Five hundred years I read the page. Now I read your shelves instead.",
    page: "{page}: whole. A page with no blanks left for Heaven to fill. The loveliest thing I’ve read in five hundred years.",
    total: "All your crafts together come to {n}. Somewhere a hero just felt his luck grow thin. I promised myself I wouldn’t mention it. I’ve mentioned it.",
  },

  // The rebel who tore the sky (sovereign): “boy”, red, the kitchen, thirty thousand years.
  chiyue: {
    notes: [
      "Boy. Your court wrote you sweet little notes after your breakthrough, and you’ve left them in a pile. I read mine for thirty thousand years. Go on.",
      "{realm}, boy. Your little court wrote. You didn’t read. I watched three empires fall for want of reading their mail. Yours won’t. Read it.",
      "Thirty thousand years and I still read every letter I’m sent, boy, even the ones begging me to die. Yours only beg you to smile. Read them.",
    ],
    notice: {
      kills: "{n} beasts, boy. When I tore the sky I left more, but I was angrier. You do it with manners. Monarchs have died for less polish.",
      gathered: "{n} things gathered with your own hands. Ore, herbs, fish. Bring the fish to my kitchen, boy. You’re still too thin for a villain.",
      made: "{n} things made. The last man who made this much for me built a dynasty. I burned it. Don’t worry, boy. I like you.",
      level: "{skill} at {n}. Thirty thousand years and I still haven’t mastered patience. You’ve mastered that. Show-off. Come here, boy.",
      ground: "Every creature of {place}, mastered. I once emptied a heaven like that. They called me a rebel. They’ll call you worse, boy. Wear it.",
    },
    log: "{n} treasures in your collection. I had a trophy room once: the Monarchs’ crowns. I melted them down for a wok. Keep yours, boy.",
    page: "{page}, every line done. Finishing things is what Heaven fears most, boy. I would know.",
    total: "Every craft together comes to {n}. Thirty thousand years old and still watching a boy climb. Don’t slow down on my account, boy. I’ll keep up.",
  },
};
