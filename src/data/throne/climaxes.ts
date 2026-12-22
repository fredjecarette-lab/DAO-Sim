// Chapter climaxes played as court scenes (src/types/throne.ts ClimaxScene), keyed by main-story beat id.
// A page's speaker is an office (its holder at play time), "empress", a companion id (only if at court: recruited,
// or a realm maiden who sits at court once her realm is won) or "narrator"; every other page has a `fallback`
// narration so the scene reads whole with empty seats.
// Office lines never assume the holder's gender; each speaks in its office's voice. All lines read true on the
// three paths (Immortal, Heavenly Demon, Fated Villain) and on every outcome of the chapters before.
import type { ClimaxScene } from "../../types/throne";

export const CLIMAXES: ClimaxScene[] = [
  // ── Chapter X · The Scribe Answers ──────────────────────────────────────────
  {
    beatId: "ch10_b5",
    title: "The Scribe Answers",
    pages: [
      {
        speaker: "narrator",
        text: "Nobody sends for them. By the second hour after the stars return, the Saintess’s observatory is full: your office holders on the spiral stair with their seals still at their belts, disciples crowding the landing below, somebody’s tea going cold on the star charts. Above the open roof the eight new constellations turn very slowly, and every sword among them points at the same place on the earth. It is Cloudpeak.",
      },
      {
        speaker: "xinglan",
        text: "*She does not look away from the sky.* “It has never written the same sentence twice. Five hundred years I read it, and it never once repeated a word.” *Her knuckles are white on the rail.* “It isn’t angry. It’s frightened. It is reaching back for the only heroes that ever worked, and it doesn’t care that you broke them.”",
        fallback:
          "Saintess Xing Lan stands at the rail with her back to your court and does not look away from the sky. In five hundred years, she says, the Script has never written the same sentence twice. It is not angry. It is frightened, and it is reaching back for the only heroes that ever worked.",
      },
      {
        speaker: "qingmo",
        text: "*Qing Mo has unrolled her Annals across the observatory floor and is reading tomorrow’s page, which ought to be blank and is not.* “‘The villain’s court scattered before the Echoes like chaff, and was not recorded.’ The Script’s hand, not mine.” *She dips her brush and strikes the line through, once, very neatly.* “I object to the grammar. And to the facts. Footnote to follow.”",
        fallback:
          "On the floor someone has unrolled an Upper Court chronicle to tomorrow’s page, which ought to be blank. It is not. In a hand that belongs to no one in the room it says that the villain’s court scattered before the Echoes like chaff, and was not recorded. A brush strikes the line through, and the ink does not argue.",
      },
      {
        speaker: "astrologer",
        text: "“Eight constellations, eight swords, and all eight aimed at Cloudpeak.” *A finger traces each in turn, the way a clerk counts coins.* “But look between them, Sovereign. There is a ninth place in that sky where a star should burn, and it is dark. That one is yours. The Script has drawn every hero it ever loved around the one hole it cannot fill.” *A pause.* “They will not come tonight. They will come when the scar in the sky opens wider. Sleep while you can.”",
        fallback:
          "The Court’s own star-readers count the new sky and come back pale. Eight constellations, eight swords, every one aimed at Cloudpeak, and between them a ninth place where a star should burn and none does. The Script has drawn every hero it ever loved around the one hole it cannot fill.",
      },
      {
        speaker: "empress",
        text: "*The Empress comes up the stair last, unhurried, and stands at your shoulder as if this were any audience and the sky any petitioner.* “It wrote eight men to kill you,” *she says.* “Let it try. It wrote every one of them before it met me.”",
        fallback:
          "Down on the landing your consorts are already quarrelling, very politely, over who will stand nearest you when the Echoes come. Nobody suggests that anyone should stand further away.",
      },
      {
        speaker: "narrator",
        text: "You stay at the rail until dawn, watching eight boys you once outplayed hang in the sky as heroes. Then you go down the stair and tell your court to sleep, and for once they obey.",
      },
    ],
  },

  // ── Chapter XI · The Echo War ───────────────────────────────────────────────
  {
    beatId: "ch11_b4",
    title: "Council of War",
    pages: [
      {
        speaker: "narrator",
        text: "At the mouth of the wound the stair widens into a plain of cooled red stone, and below it, as far as Fate Sight reaches, the Echo hosts are drawing up in gold. Your court holds its council as it holds every audience. Someone has cut two rows of seats from the red rock in the night, so that a court at war may still sit as a court, and the eight seals stand on a slab where the throne would be.",
      },
      {
        speaker: "marshal",
        text: "*A spear point scratches the plain into the stone.* “Eight hosts, Sovereign, every one drawn up the way a storyteller would draw it: the hero in the centre, gold banners, no reserve. The Script means to set each of them against the woman it once wrote for him.” *The spear point taps twice.* “Let it. It paired them by its own pages and has never read ours. We hold the centre and let them come, and when the pairs meet, every hero meets someone who chose to be there.”",
        fallback:
          "Your field captains scratch the plain into the stone with spear points: eight hosts, eight heroes in eight centres, gold banners and no reserve, drawn up like a storyteller’s battle. The Script means to set each hero against the woman it once wrote for him. The plan, when it comes, is very simple: let it.",
      },
      {
        speaker: "justice",
        text: "“A word on the law of it, before the blades.” *The Minister of Justice does not rise.* “Those are not the men this court judged. Lin Feng, Chu Tianming and the rest have had their sentences, whatever they were, and Cloudpeak does not try a man twice. These are copies, written to undo our verdicts.” *A flat look down the plain.* “Nobody here owes them mercy. Nor hatred. Only an end.”",
        fallback:
          "Someone asks, quietly, whether it is murder to cut down a man you have already judged. The court answers almost as one: those are not the men Cloudpeak sentenced. They are copies, written to undo its verdicts, and they are owed neither mercy nor hatred, only an end.",
      },
      {
        speaker: "spymaster",
        text: "“Three nights watching them from the stair, Sovereign, and this is what I learned.” *A slip of paper, the ink still damp.* “They never speak to one another. They don’t need to: all eight hang from one golden thread, the way puppets share a hand. Strike one and the rest flinch.” *A fingertip rests on the last name on the slip.* “And Jiang Wuya’s Echo keeps to the rear and does nothing. In my trade, the one who does nothing is the one to watch.”",
        fallback:
          "Your scouts come back from three nights on the stair with one report between them. The Echoes never speak to one another; all eight hang from a single golden thread, as puppets share a hand. And Jiang Wuya’s Echo keeps to the rear and does nothing at all, which frightens the scouts more than the rest of the host together.",
      },
      {
        speaker: "fengling",
        text: "*The War-Queen has brought her drums up the stair, and her banner-sergeants stand behind the second row of seats as if they had always sat there.* “Duan Lie’s copy is down there in the gold, Sovereign. Heaven scheduled my surrender to him.” *A belly laugh turns heads all along the slab.* “I had other appointments then, and I have one now. Give me his flank, and the Script can watch what it wrote me for.”",
        fallback:
          "Drums come up the stair behind the council all night: banners from whatever realms stand with Cloudpeak, each asking only where to stand. Nobody tells them to go home, and by dawn the second row of seats has standing room behind it.",
      },
      {
        speaker: "lengshuang",
        text: "*The Snow Queen has said nothing all council, and the red stone under her seat has frosted white.* “Qin Haoran’s is the fourth banner from the left.” *She does not point; she has never needed to.* “The Script promised him Our hand. We will give it to him.” *A silence, used like a blade.* “Once. That is all.”",
        fallback:
          "The Script has drawn up its heroes against the women it once wrote for them, and some of those women are a realm away tonight. The court sets a cup on the slab for each of them, untouched, and leaves room for them on the line.",
      },
      {
        speaker: "chilian",
        text: "*Chi Lian is lounging on the war slab with one bare foot on the map, and nobody has asked her to move it.* “Chu Tianming’s is mine, boy. Mine and Ming Yue’s. He wrote me a poem once.” *She smiles with a great many teeth.* “My grandmother is watching from the top of the stair. Thirty thousand years she has waited to see someone get this far. I intend to show off.”",
        fallback:
          "Chi Lian has been lounging at the edge of the council with her feet on the map, and when the hosts are shared out she claims Chu Tianming’s Echo before anyone else can speak: hers and Ming Yue’s. Her grandmother is watching from the top of the stair, she says. She intends to show off.",
      },
      {
        speaker: "empress",
        text: "*The Empress has listened to all of it without a word. Now she rises, and the council rises with her.* “The Script wrote every woman on that field as a prize for one of those boys. It forgot to ask us.” *She takes your hand and does not let it go until the horns.* “Go and win, my lord. I will be at your left, where I always am.”",
        fallback:
          "When the council ends nobody makes a speech. Your court simply stands, as one, and takes up its weapons, and the women the Script once wrote as prizes are the first to walk out onto the plain.",
      },
    ],
  },

  // ── Chapter XI · The Night Before the Last Sentence ─────────────────────────
  {
    beatId: "ch11_b4h",
    title: "The Last Fire",
    pages: [
      {
        speaker: "narrator",
        text: "Somewhere past midnight a jar of Cloudpeak wine appears that nobody admits to having carried up the stair, and it goes round the fire from hand to hand. One by one, as a court does when it is about to be tested, your people raise their cups.",
      },
      {
        speaker: "chancellor",
        text: "“To the treasury, Sovereign, which this war has emptied twice and you have filled three times.” *The cup lifts.* “I have closed every account but one. Tomorrow’s. I would very much like it to balance.”",
        fallback:
          "Someone raises a cup to the treasury, which the war has emptied twice and the Sovereign has filled three times. The whole fire groans, and drinks to it anyway.",
      },
      {
        speaker: "justice",
        text: "“To the sentence.” *The cup rises without a smile.* “The Script passed it on you ten thousand years ago, without a hearing, and has been carrying it out ever since. Tomorrow, Sovereign, you appeal.”",
        fallback:
          "An old guard at the edge of the light drinks to the sentence the Script passed ten thousand years ago without a hearing. Tomorrow, the guard says, the Sovereign appeals.",
      },
      {
        speaker: "physician",
        text: "“To everyone who comes back tomorrow with all their fingers.” *The cup tips toward you.* “And to the ones who don’t, who will be in my tent by noon, complaining. I have brewed for both. Drink that slowly, Sovereign. It is the last wine I’ll allow you until this is over.”",
        fallback:
          "The sect’s healers drink to everyone who comes back with all their fingers, then go back to rolling bandages by the firelight, because they know better than to trust a toast.",
      },
      {
        speaker: "spymaster",
        text: "*The cup is raised from the shadow just past the firelight.* “To the one thing I could not learn: what you will do with the pen. I have asked everyone, Sovereign. I have asked the wine.” *A dry laugh.* “The wine doesn’t know either.”",
        fallback:
          "Out in the dark beyond the fire the Shadow Hall’s watchers keep their posts and drink nothing. In all their years, one of them says, they have never failed to learn a secret, and they cannot learn what the Sovereign will write.",
      },
      {
        speaker: "envoy",
        text: "“To the sects below, who will wake one morning soon and not know why the sky looks different.” *The cup lifts toward the dark where the Nine Provinces lie.* “I’ll go down and tell them, after. I have been rehearsing it all evening, Sovereign. It still sounds unbelievable.”",
        fallback:
          "Someone lifts a cup toward the dark where the Nine Provinces lie: to the sects below, who will wake in a few days and never know how close they came to another hero.",
      },
      {
        speaker: "marshal",
        text: "“To the hosts.” *The cup goes up high, and then a little wine goes down onto the red stone.* “To the ones who held the line at the mouth of the wound, and the ones still lying there. One more sword to break, Sovereign. I have never wanted a battle less, or been readier for one.”",
        fallback:
          "At the edge of the firelight the soldiers of the Echo War drink to their dead in silence, one swallow each, and pour the rest onto the red stone.",
      },
      {
        speaker: "works",
        text: "“To the gate.” *The cup is raised in a hand still grey with stone dust.* “Your Mountain Gate, Sovereign, where this road began. I set its last stone to outlast anything the Script could throw at it.” *A grin.* “Come home through it and prove me right.”",
        fallback:
          "The builders who cut tonight’s seats out of the red rock drink to Cloudpeak’s Mountain Gate, where this road began, and swear it will still be standing when you come home through it.",
      },
      {
        speaker: "astrologer",
        text: "“To the stars, which have stopped moving.” *The cup lifts to a sky with nothing written in it.* “Every constellation in Heaven has held still since the Echoes broke, Sovereign. They are not waiting on the Script. For the first time in ten thousand years, they are waiting on you.”",
        fallback:
          "Someone points up. Every star in the sky has held still since the Echoes broke, and for once they are not waiting on the Script. They are waiting on you.",
      },
      {
        speaker: "empress",
        text: "*The Empress raises her cup last, and does not drink; she sets it down beside yours.* “Everyone has toasted the war. I will toast the morning after it, when it comes.” *She leans her weight against your shoulder.* “Come back to me, my lord. That is not a request.” *The fire burns low, and nobody else says anything at all.*",
        fallback:
          "The fire burns low. Nobody says anything more, and nobody leaves, and when the jar comes round to you at last it is empty, and you find you do not mind.",
      },
    ],
  },

  // ── Chapter XII · The Pen of Heaven (before the ending is chosen) ───────────
  {
    beatId: "ch12_b6",
    title: "The Court Assembles",
    pages: [
      {
        speaker: "narrator",
        text: "Before you write, your court comes up to you. Nine steps of black bamboo rise to the Scribe’s desk, worn hollow by a hand that climbed them every day for longer than the world has had a name, and your people climb them one at a time, as they once climbed Cloudpeak’s broken stair to your gate. Each of them stops beside you for a moment. Not one of them tells you what to write.",
      },
      {
        speaker: "chancellor",
        text: "“The ledgers, Sovereign.” *A thick book goes down on the corner of the desk, closed.* “Every stone Cloudpeak ever spent and every debt it ever called. It balances.” *A small bow.* “Whatever you write, someone must keep the accounts after the last page. I’ll be here with the ink.”",
        fallback:
          "Someone sets Cloudpeak’s ledger on the corner of the Scribe’s desk, closed. Every stone the sect ever spent and every debt it ever called is in it, and it balances.",
      },
      {
        speaker: "justice",
        text: "“I have passed a great many sentences in your name.” *A bow, not deep.* “I never once asked a court to tell me its verdict before I gave mine. I won’t ask for yours. Whatever you write, Sovereign, this realm will be held to it.”",
        fallback:
          "Behind you the court’s judges stand in a row and say nothing. A judge does not ask for the verdict before it is given.",
      },
      {
        speaker: "physician",
        text: "*Two fingers rest on your wrist for the space of a breath.* “Steady. Good.” *The hand withdraws.* “The pen weighs nothing, Sovereign. It is what it writes that is heavy. Don’t let your hand shake.”",
        fallback:
          "One of Cloudpeak’s healers takes your pulse without asking, as before every great battle since the first, and nods. It is steady.",
      },
      {
        speaker: "spymaster",
        text: "“For the first time in my life,” *low, at your ear,* “nobody knows what happens next. Not the Script, not the Alliance, not me.” *A short, surprised laugh.* “I thought I would hate it. Write slowly, Sovereign. I want to enjoy this.”",
        fallback:
          "The Shadow Hall’s people have nothing to report. For the first time in the history of the world nobody knows what happens next, not the Script and not the spies, and they look almost giddy about it.",
      },
      {
        speaker: "envoy",
        text: "“The sects will ask me what you wrote.” *A hand rests on the Envoy’s seal.* “The Alliance, the old courts, the little sects in the hills. I will tell them the truth, whatever it is, Sovereign. I would only like to say that I was standing here when you wrote it.”",
        fallback:
          "Soon every sect in the Nine Provinces will want to know what was written here. Your court means to tell them the truth, whatever it turns out to be, and to say that it was standing behind you when you wrote it.",
      },
      {
        speaker: "huaqing",
        text: "*The Empress of the Upper Heavens climbs the nine steps as if they were hers, and for the whole length of the climb nobody is quite sure they are not.* “Three thousand years on the Cloud Throne, and I never once stood behind anyone.” *She stands behind you.* “The realms you won have sent their crowns up this stair, Sovereign. Not one of us came to advise you.” *Dryly.* “We came to make certain the ending mentions us.”",
        fallback:
          "Behind your court come the realms: whatever crowns and banners stand with Cloudpeak, climbing the nine steps in their turn and halting a respectful step below the desk. None of them offers advice. They have come to be in the ending.",
      },
      {
        speaker: "marshal",
        text: "“The hosts are stood down, Sovereign.” *A sword is unbuckled and laid at the foot of the stair, hilt toward the desk.* “No wall left to hold, no Echo left to break. It is a strange thing, to stand behind you with nothing to guard.” *A breath.* “I find I like it.”",
        fallback:
          "At the foot of the stair the captains of the Echo War unbuckle their swords and lay them down, hilts toward the desk. There is no wall left to hold, and nothing left to guard.",
      },
      {
        speaker: "works",
        text: "*A palm presses flat on the Scribe’s desk, testing the grain like timber.* “Good wood. Old. I would have built it better.” *A glance up.* “Every hall at Cloudpeak I built to stand after the story ended, Sovereign. Write us an ending worth the roof.”",
        fallback:
          "Someone runs a hand along the Scribe’s desk and remarks, to no one in particular, that every hall at Cloudpeak was built to stand after the story ended. Now they will find out.",
      },
      {
        speaker: "astrologer",
        text: "*A face turned up toward a sky that is only shelves.* “Every thread in Heaven, gold and red and grey and black, is holding still, Sovereign. I have read the sky all my life, and tonight there is nothing in it to read.” *Quietly.* “It is the most beautiful thing I have ever seen.”",
        fallback:
          "Through the endless shelves, faint and far, you can feel the stars of the Nine Provinces holding still: every thread in Heaven, gold and red and grey and black, waiting on one hand.",
      },
      {
        speaker: "empress",
        text: "*The Empress comes up last and stands at your left, where her seat stands in the Hall.* “You climbed this stair once before, and lost everything.” *Her hand closes over your free one.* “Not this time. Whatever you write, my lord, write it in your own hand. I will know if it isn’t.”",
        fallback:
          "Last of all comes the silence of your whole court at your back: everyone who ever climbed your stair, everyone who stayed. Ten thousand years ago you stood at this desk alone.",
      },
    ],
  },
];
