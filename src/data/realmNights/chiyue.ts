// Matriarch Chi Yue's nights in her chamber behind the Hall Above Nothing (Crimson Eclipse Abyss).
// Canon: docs/STORY_BIBLE.md, realmHalls/crimson_eclipse_abyss.ts, domains/oath/oath5.ts, companions/packC.ts.
// The robe night has only its back painting, so all four pages sit over it.

import type { RealmNightDef } from "./types";

export const REALM_NIGHTS_CHIYUE: RealmNightDef[] = [
  {
    id: "chiyue_robe",
    set: "robe",
    title: "The Name She Mislaid",
    pages: [
      `*Her private chamber lies behind the Hall Above Nothing, and it is the only room in the Abyss with walls: black wood carved in coiling clouds, candles on the ledges, incense threading the air. Chi Yue stands at the great arched window with one hand on its frame and her back to you. The crown of the Eclipse is gone. She has kept the pins, ruby-headed, gold chains swinging from her piled hair, and let the rest fall black and grey down her bare back. A corset of crimson lace is laced tight up her spine in red cord; below it, black lace shorts stitched with red spider lilies and golden waves cling to her hips. A sheer crimson shawl hangs from her elbows to the floor.* “Shut the door, boy,” she says without turning. “Then look as long as you like. I’ve been looked at by worse.”`,
      `*You come to stand beside her. The window does not look out on the void, as every other opening in her domain does. It looks down, through the thinnest place in the wound, on a range of pine-crowned crags in mist, very far below, washed red by the eclipse.* “Cut it myself, the first century,” she says. “Took a while to find the angle.” *Embers drift past the glass on the void wind.* “Goats on those cliffs, boy, above a fishing village that’s been under the sea for twenty thousand years. One goat in particular, called General, who hated everyone.” *Her mouth curls.* “A girl used to sit up there with a stolen book. She read the first page of the Script on that ledge, the third from the left.” *She taps the glass with one crimson nail.* “I always know where to look.”`,
      `*She turns her head just enough to look at you over her bare shoulder, crimson-eyed, and the gold chains at her upper arms chime against their tassels.* “Do you know what that girl was called?” *You don’t. Nobody does.* “Neither do I.” *She says it lightly, the way she tells apocalypses as anecdotes.* “Chi Yue I took the night I climbed, off the red moon. The girl’s name I never wrote down. Heaven never had to burn it. I set it aside for a few thousand years, and when I went back for it, it was gone. Her mother’s face went the same way. Then the sound of the sea.” *A strand of grey lifts across her cheek in the draught.* “The grey came the night I heard about Hua, since you’re wondering. I could unmake it with a thought. I don’t.”`,
      `*She looks back down at the crags.* “That’s why I kept yours, you know. When Heaven burned your name out of every book and every mouth below the sky, I said it into the void every ninety-nine days, out loud, so I’d hear it.” *Her hand tightens on the carved frame.* “Not loyalty. Not sentiment. I knew exactly what it costs to lose a name, and I wasn’t going to let Heaven take one more off me.” *A pause, very dry.* “Don’t make that face. It’s the face the law forbids. I can feel it on the back of my neck.” *She turns at last, the shawl sliding from one arm, and leans against the window frame to study you, unhurried: a woman who has decided to say one thing more than she meant to.*`,
    ],
    ask: `“You had your name burned and got it back; I simply mislaid mine. If you were to give me one, boy, for this room only, what would it be?”`,
    answers: [
      {
        label: "Keep Chi Yue. You chose it yourself.",
        reply: `*She looks at you a long time, unreadable.* “That’s a coward’s answer.” *Then, slowly, the corner of her mouth goes.* “No. It isn’t. It’s a refusal.” *She turns the name over the way she turns her rings.* “Every other name anyone ever had was given to them. Mother, clan, Heaven. That one I took off the sky with my own hands, the night I climbed it.” *She touches your chest with one fingertip.* “You’re telling me the girl didn’t lose anything. She traded up.” *A low laugh.* “I’ve heard worse arguments from Monarchs. Say it, then. In here. Say it the way you said no to me ten thousand years ago: as if you mean to be held to it.”`,
      },
      {
        label: "General. After the goat.",
        reply: `*For one heartbeat the Abyss is perfectly silent. Then she laughs: the real laugh, the one her exiles hear perhaps once a century, so loud that the candles flatten and a rubble-island somewhere outside bumps into its neighbour.* “General!” *She has to hold on to the window frame.* “That vile animal bit a tax collector and two of my cousins, and lived to twenty-six out of pure contrariness.” *She wipes her eyes with the edge of the shawl.* “The only creature on that mountain that ever refused anything before I did.” *She points a crimson nail at you, still shaking.* “Call me that outside this room and I’ll eat you. In here,” *her smile turns slow and wicked,* “you may give me orders, boy. Let’s see if I follow them.”`,
      },
      {
        label: "I’ll find the real one in Heaven’s pages.",
        reply: `*Her eyes go very still and very crimson.* “Heaven’s.” *She breathes it.* “Of course. It wrote the first page about me. It had to call me something.” *For a moment she looks less like the Matriarch of the Eclipse than a girl on a ledge with a stolen book.* “Thirty thousand years, and it never once occurred to me that what I lost, the old scribbler kept.” *Her hand closes in your robe.* “When we reach the desk, boy, you’ll hold him still and I’ll read the first page. Not to tear it out.” *Her voice drops, rough at the edges.* “Only to hear what my mother called me.”`,
      },
    ],
    close: `*She takes the last ruby pin from her hair and drops it on the ledge, and the black and grey comes down over both of you as she pulls you from the window by your collar. The shawl goes; the red cord goes, crossing by crossing, slower than you would like and exactly as slow as she intends. Far below, the crags turn from red to grey to gold. When the eclipse pales toward morning she is asleep against you, one hand on the window frame, as if holding on.*`,
  },
  {
    id: "chiyue_silk",
    set: "silk",
    title: "Everyone She Outlived",
    pages: [
      `*The round window over the void is open tonight, and the eclipse hangs in it like a coal in a ring. Chi Yue lies along the stone seat beneath it in a drift of crimson and black velvet cushions, a goblet of dark wine at her lips. She is wearing a thing of red lace that a dressmaker would have to call a gown for want of a better word: a high halter collar fastened at the throat with a single ruby, the bodice worked in gold thread and red spider lilies over her breasts, loops of fine gold chain beneath, and then a sheer red veil of lace falling open over her bare stomach to the little embroidered briefs at her hips. A robe of red gauze has slid off her shoulders, and she has not bothered to retrieve it.* “You’re late,” she says over the rim. “The wine wasn’t.”`,
      `*She lets you sit at her feet, then puts them in your lap, which is what she meant all along.* “Eclipse-wine. Seven thousand years in the cask.” *She tilts the goblet so the red light swims in it.* “I laid it down the year I took up with a man who carved jade. Beautiful hands, no ambition whatsoever. I adored him for forty years.” *She drinks.* “Then he was old, and then he wasn’t anything. I’d meant to make him immortal. He said he’d rather be a good carver than a bad cultivator.” *Her nails tap the glass.* “There were emperors, after. A general. A demon god. A dragon who wanted the sky as badly as I did. All dead.” *She says it like a list of vintages.* “I have outlived everyone I ever let into this room, boy.”`,
      `*She rises, leaving the goblet and the gauze on the cushions, and crosses to the carved arch that opens on her bed, where thick silk in crimson and old gold lies heaped in the candlelight. She stops on the threshold with one hand on the black wood and looks back at you over her shoulder, and the candles show you the rest of it: fine red straps crossing her bare back, a band of gold-stitched lace beneath, little gold chains swinging at her ribs; black lace edged in red over the full curve of her hips, sheer as smoke.* “I don’t keep portraits,” she says. “The exiles think it’s vanity. It’s arithmetic. You hang a face on the wall, and one morning you find you only remember the painting.”`,
      `*Her fingers move on the carved wood, tracing a cloud.* “The jade carver. I can’t see his face any more, boy. I can see his hands. Hua’s laugh I still have. The dragon I remember as a colour.” *Her voice is perfectly even; she has told herself this many times.* “Ten thousand years I kept your name because I was afraid of losing it. Then you walked up my rubble in a new face, and I knew you anyway.” *She turns fully toward you in the arch.* “Here is what I have never said aloud, so take it carefully. I am not afraid of Heaven. I am not afraid of the desk. I am afraid of the morning I wake in that bed and have to try very hard to remember your hands.”`,
    ],
    ask: `“One of us will outlive the other, boy; that’s arithmetic too. Which would you choose it to be?”`,
    answers: [
      {
        label: "You. You’re better at it than I am.",
        reply: `*Her eyes flash, and for a heartbeat you think she will throw something.* “Better at it.” *Then she laughs, short and harsh, and the anger goes out of it.* “I am, damn you. Thirty thousand years of practice.” *She comes back across the room and stands over you, very close.* “Then you’ll leave me something better than a name. Not a portrait. Something I can’t lose.” *She takes your hand and presses it flat to her bare ribs, under the little chains, over her heart.* “Leave it here. Every night. Until I could find it in the dark at the bottom of the void.” *Quietly:* “That’s the price. You may pay it in instalments.”`,
      },
      {
        label: "Me. I’ll keep you as you kept me.",
        reply: `*She goes very still.* “You’d choose to be the one left.” *It isn’t quite a question.* “You don’t know what you’re offering. The first thousand years are the worst. Then they get worse in a different way.” *She studies you, and something old and tired in her face eases a fraction.* “Ten thousand years ago you couldn’t have carried it. You’d have built me a shrine and wept on it.” *She touches your jaw.* “Now you’d say my name into the void every ninety-nine days, wouldn’t you. Out loud. Just to annoy Heaven.” *Her voice catches on the last word, only slightly.* “That’s the most romantic thing anyone has ever offered me, boy, and it’s a funeral. Typical.”`,
      },
      {
        label: "Neither. We take the pen first.",
        reply: `*Her smile comes slow and crimson.* “Neither.” *She leans in the arch, considering you as if you were a jar labelled ‘Do not’.* “You think the pen can write that? Two names, and no last page.” *She crosses back and settles astride your knees, unhurried.* “It wrote every death I ever mourned. Every short life, every long one that ended anyway.” *Her nails rest lightly at your throat.* “Take it, boy, and leave us without an ending, and I’ll be the first woman in thirty thousand years who never has to remember anyone’s hands.” *She kisses you once, hard.* “Arrogant. I chose well.”`,
      },
    ],
    close: `*She takes your hand and leads you through the arch to the heaped crimson and gold, and for the rest of the night she memorises. Not in words: with her fingertips, slowly, as if learning a script in the dark, your hands first and then everything else. The eclipse hangs in the round window and does not move. When the red light pales toward morning she is still awake, still learning, and does not pretend otherwise.*`,
  },
  {
    id: "chiyue_couture",
    set: "couture",
    title: "The Top of the Stair",
    pages: [
      `*Your wedding night, and the Matriarch of the Eclipse has not got into bed so much as arranged herself upon it. She sits on the edge of the great carved bed among crimson velvet and spilled gold silk, one leg drawn up, a glass of dark wine raised in salute. Black stockings run up her thighs, their tops worked in red and old gold lace; gold garter straps cross her hips to little red lace briefs; a bra of black lace framed in crimson and gold lifts her breasts, harnessed with red straps that meet in a gold ring at her breastbone, gold chains slung beneath. Her black and grey hair lies loose over her shoulders. Through the tall window behind her the eclipse sits over the dark spires of the rubble like a seal on a letter.* “Husband.” *She tastes the word with the wine.* “The first new word I’ve learned in an age.”`,
      `*She drinks, and holds the glass out for you to finish.* “The Saintess sent a wedding gift, did you know? A book of etiquette for brides. Annotated.” *Her smile is pure delight.* “I’ve sent her a mountain range.” *Then her eyes drift past you to the far end of the chamber, where a stair of nine stone steps, carpeted in red, climbs to a round window and a small balcony, and nothing else at all.* “You’ve wondered about that.” *You have.* “Every night for thirty thousand years I’ve climbed it before I slept. Nine steps. I stand at the top until I’m bored, and then I come down alive.” *She swirls the dregs.* “It’s the oldest thing I do, boy. Older than the law. Older than the slate.”`,
      `*She sets down the glass, rises, and climbs it now, unhurried, while you watch. At the top she stops before the round window with the eclipse burning behind her, one hand on the stone post where a red velvet cloth hangs and a little censer smokes, and looks back at you over her shoulder. Her back is bare to the waist but for the gold: chains in a lattice from the jewelled collar at her throat down across her shoulder blades, like a net cast over a red sea. Black satin and red lace cling to her hips; red velvet garters with gold rings hold seamed stockings that run straight as a plumb line down to the steps.* “Heaven wrote my ending on the first page,” she says. “The old witch at the top of the stair. The final hero climbs. That’s all.”`,
      `*Her other hand settles on her hip, a pose for a portrait nobody will ever paint.* “So I built the stair, and I climb it, and I wait. Every night. Spite is a discipline, boy; it wants practice.” *Her voice is dry as old wine, and something moves underneath it.* “Here is the part I’ve never told the exiles. Some nights, the long ones, I stood up here and hoped he’d come. Not to win. Only to have it finished.” *The censer smoke curls past her face.* “And tonight a man climbed those steps behind me to take my hand, and I found I wanted a thing I have not wanted once in thirty thousand years.” *She looks down the stair, then at you.* “I want to come down, and stay down.”`,
    ],
    ask: `“If you take Heaven’s pen, boy, what will you write at the top of my stair instead?”`,
    answers: [
      {
        label: "Nothing. Your ending is yours to write.",
        reply: `*She stares at you, and then she laughs, outraged.* “Nothing! I marry the one man with the pen in his hand, and he hands it back to me.” *She comes down one step, then another.* “Do you know how insulting that is? Thirty thousand years I wanted to be the one holding it.” *Another step. Her voice has gone low.* “And the moment you offer, I find I don’t want to write a word of it. I want to find out.” *She stops on the step above yours, which makes her taller, which she enjoys.* “Fine. Blank. I’ll make it up as I go, like a goat on a cliff, and you’ll walk beside me and complain.”`,
      },
      {
        label: "A dull old age, on ground of your own.",
        reply: `“Dull,” *she repeats, as if it were the name of a rare poison.* *She comes down the steps toward you slowly, savouring it.* “Ground that stays put. A vine that sulks. Exiles who grumble about the harvest instead of dying gloriously.” *Her eyes are bright.* “Hua would have liked that. She always said I didn’t know how to be bored.” *She reaches the last step and stands there, level with you at last.* “Thirty thousand years of glory, boy, and you’re offering me Tuesdays.” *She takes your face in both hands.* “Write me a great many of them. Badly, if you must. I’ll correct the spelling.”`,
      },
      {
        label: "That the hero climbed, and it didn’t matter.",
        reply: `*Her eyes go crimson and delighted.* “Didn’t matter.” *She leans on the post, savouring it.* “Not that he never came. That he came all the way up, sword and speech and Heaven’s blessing, and found the old witch drinking with her husband.” *Her laugh is low and wicked.* “And we offered him a glass. And he went home.” *She begins to come down, one step at a time, hips swaying, gold chiming.* “That’s the ending I want, boy. Not victory; victory is for heroes. I want Heaven to send its very best, and for it not to matter in the least.” *She reaches you.* “Write that. Then carry me to bed.”`,
      },
    ],
    close: `*In the end she does not wait to be carried. She comes down the last step on her own and takes your hand, and you go together to the great carved bed, and for the first night in thirty thousand years the stair stands empty behind you. The eclipse holds a very long time. Toward morning she wakes once, looks toward the round window, laughs softly at nothing, and does not get up.*`,
  },
];
