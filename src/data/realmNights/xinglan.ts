// Saintess Xing Lan's nights in her chambers at the top of the Lamp Tower (Starfall Celestial Court).
// Canon: docs/STORY_BIBLE.md, realmHalls/starfall_celestial_court.ts, domains/oath/oath5.ts, companions/packC.ts.
// By her first night she has co-signed herself out of the Script (xinglan_q4) and is ageing again.

import type { RealmNightDef } from "./types";

export const REALM_NIGHTS_XINGLAN: RealmNightDef[] = [
  {
    id: "xinglan_robe",
    set: "robe",
    title: "The Girl Who Waved",
    pages: [
      `*The top room of the Lamp Tower is warmer than you expected. A lantern glows on the table by the round lattice window, the old clay lamp burns low on its ledge, and incense curls past a star chart pinned beside the frame. Xing Lan sits among violet cushions in a gown you have never seen at court: night-blue gauze sewn with silver constellations, lace at the breast, the neckline slipped off both shoulders. Her hair is down, a long dark river, with only two silver crescents caught in it.* *The frost-silver circlet lies on the table, set aside the way a scholar sets down a brush mid-sentence.* “Don’t look at it,” she says. “Look at me. That’s rather the point of taking it off.”`,
      `*You sit at the edge of the cushions. Up close, the silver stars on her gown are all slightly wrong: the Wolf a thumb’s width out of place, the Plough missing its handle.* “I embroidered it myself, in my second century,” she says. “Every star misplaced on purpose, so no astrologer could read me off my own sleeve.” *Her hand rests on her knee, very still, the way it does when she is deciding something.* “You’ve heard the village story. A star falls, a girl lies in the crater, the Court comes when she’s six and takes her away. Everyone tells it as a theft. Rou tells it so well she cries.” *She looks at the clay lamp, not at you.* “It isn’t quite what happened. I’ve never said so. I thought tonight I might.”`,
      `*She rises and crosses to the arched window above her desk, where the charts are pinned three deep and the brass armillaries catch the lamplight, and kneels there on the silver cushions with her back to you. You see the back of the gown for the first time: a bodice laced from her waist to her shoulder blades in silver ribbon, tied in a bow that trails down over the lilac gauze.* “The star-maidens lace me every morning,” she says. “Five hundred years of the same nine crossings. Undo it, would you. Slowly. I want not to know which one you start with.” *You start at the bow.* *Her breath catches, then steadies, and her bare back warms under your knuckles as the ribbon gives, crossing by crossing.*`,
      `*She lifts one hand toward the glass, palm up, and a pearl of starlight gathers there, small and white and turning.* “They came in spring. A cart with silver wheels, a man in a robe like the night sky, and a box of honey sweets.” *The little light trembles.* “My mother hid me in the clay pit behind her kiln and told me to be quiet as a toad. Then I heard him say ‘Heaven’s Daughter’ in the lane, and I thought it was the most beautiful thing anyone had ever called me.” *Her voice stays crisp; the light in her palm does not.* “So I climbed out. I walked to the cart myself. I didn’t cry, {name}. I waved. She stood in the lane with clay to her elbows, and I waved at her as if I were off to a fair.”`,
    ],
    ask: `“Five hundred years I’ve let them call it a theft. What do you call a child who climbs into the cart herself?”`,
    answers: [
      {
        label: "“A child who was promised wonders.”",
        reply: `*She makes a small, impatient sound, the one she keeps for apprentices who give the obvious answer.* “That’s what Mo Qing would say. It’s what I’d say, to anyone else.” *The light in her palm steadies a little all the same.* “Do you know what I wanted to see? Not Heaven. The silver wheels. I thought the cart would be made of stars all the way through.” *She laughs, low, at herself.* “It was painted wood. I was so disappointed I sulked for a week, and by then the tower door was locked.” *She closes her hand, and the light goes out between her fingers.* “Promised wonders. Yes. All right. I’ll let the girl have that much.”`,
      },
      {
        label: "“Your mother lit the lamp anyway.”",
        reply: `*She goes very still, the loosened ribbon sliding off her shoulder.* “She did.” *She turns her head, just enough for the lamplight to find her cheek.* “Every New Year, for the rest of her life. A clay toad, so I’d know it was hers.” *Her voice thins.* “A lamp is for someone you expect home. Not someone you blame.” *She is quiet a long while.* “I watched that light for five centuries and thought it meant she was waiting to forgive me. It meant she never once thought there was anything to forgive.” *She presses the back of her wrist to her eyes, briefly, crisply, like blotting ink.* “I hate it when you’re right in a way I didn’t draft.”`,
      },
      {
        label: "“Brave. You’ve been climbing out ever since.”",
        reply: `*That surprises her; you see it land, a small, startled widening of the eyes.* “Climbing out.” *She turns the thought over like a stone with something living under it.* “Out of the clay pit. Out of the tower door at eighty, as far as the stair. Out of the glass room.” *Her mouth curves, very slightly.* “And out of this gown, apparently, with help.” *She lets the light float up from her palm and settle against the window, a small new star among the old ones.* “Put it that way and the girl in the lane wasn’t a traitor. She was only early.” *She reaches back for your hand without looking, and finds it.* “I’ll keep your version. Don’t revise it.”`,
      },
    ],
    close: `*She doesn’t put the little light out. It hangs in the arched window all night, a star no chart has ever recorded, while the gown slides to the floor in a whisper of silver and gauze and she draws you down among the cushions.* *Somewhere past midnight she says it once more, against your shoulder:* “I waved.” *This time it sounds like something she is allowed to have done. Before dawn she gets up, trims the old lamp so it faces south, and comes back to you smiling.*`,
  },
  {
    id: "xinglan_silk",
    set: "silk",
    title: "Four Thousand Times Beautiful",
    pages: [
      `*Tonight the arch of her chamber stands open to the sky, and the night mist rolls in low over the stone, curling round the candles she has set on the floor in a careless ring. Xing Lan kneels in the middle of them on star-stitched violet cushions, wearing almost nothing: lace the grey-violet of frost on a dusk window, worked with frost-flowers and sheer enough that the candlelight goes straight through; a fringe of tiny silver crescents swinging along its lower edge; briefs to match, tied at each hip with a single ribbon. Two silver crescents hold back her hair. She watches you take it in, cool and very attentive, as if checking your reading against a text.* “Rou’s choice,” she says. “No. That’s a lie. Mine.”`,
      `*She smooths one hand down her bare thigh, unhurried.* “Do you know how many love scenes Heaven drafted for me? I counted, once. Two thousand and six, across ninety-six heroes.” *Her voice is perfectly level.* “Every one described me. My skin was snow four hundred times. My eyes were stars nine hundred. I was called beautiful, in Heaven’s own hand, four thousand and eleven times, and I read every one of them at night in my tower, about a body nobody had touched.” *The candles gutter in the mist.* “You learn to stand outside it. I wore myself like a court robe that belonged to the Court.” *She looks down at the lace on her skin, then up at you.* “I bought this in the Citadel market. With coins. Heaven has never seen it.”`,
      `*She turns on the cushions, sitting back on her heels with her back to you, and lifts one hand toward the open arch. A pearl of starlight drifts down out of the sky to hover above her fingertips. Silver straps cross and cross again over her bare back; the lace below them is cut low and clings to the curve of her hips, scattered with tiny stars. On its stand among the candles the old scrying sphere wakes and burns with a single bright point, as it does whenever someone in the room is about to be surprised.* “The first night,” she says, “I knew how it would go, and I was wrong. I’ve been wrong eleven times since. I keep count.” *A glance over her shoulder, a faint flush.* “But my body still thinks it’s reading a draft. It waits for the next line.”`,
      `*She lets the little light settle on her shoulder like a moth.* “Here is the shameful part, since we’re undressed.” *She says it to the window, crisply, the way she reads out an unwelcome forecast.* “When you touch me, half of me is with you and half of me is checking it against the drafts. ‘His hand at her waist, line six.’ ‘She sighs, line nine.’ I catch myself sighing on cue and I could weep.” *Her fingers close round the starlight.* “Nobody took anything from me, {name}. They didn’t need to. Heaven wrote me so thoroughly that I’ve never been sure which parts of me are mine.” *She turns her face to you; the composure is there, but thin as lace.* “So I have a request, and it’s an odd one.”`,
    ],
    ask: `“Tell me one thing about my body that Heaven never wrote down. Not ‘beautiful’; it used that four thousand times.”`,
    answers: [
      {
        label: "“The little mole beneath your eye.”",
        reply: `*Her hand goes to her cheek before she can stop it.* “That.” *She sounds almost offended.* “Every draft said my face was without flaw. Rou has powdered that mark out every morning for four centuries because I asked her to, because a flawless face was the only weapon I was given and I didn’t want a crack in it.” *She touches it with one fingertip, as if meeting it for the first time.* “No hero ever saw it. No line ever had it.” *Slowly, she lets her hand fall.* “No powder tomorrow, then. Let the Court look, and wonder what else Heaven missed.” *She tilts her face up to yours.* “Kiss it. I want to know what it feels like to be read correctly.”`,
      },
      {
        label: "Kiss the thin scars across her palms",
        reply: `*You take her hands, turn them up in the candlelight, and kiss the fine white seams across both palms, where the glass room’s panes opened her skin and she refused to let anyone bind it.* *She doesn’t breathe for a moment.* “Six panes. One for each century.” *Her voice has gone low and unsteady.* “Heaven drafted my wedding to ninety-six men and never once drafted me bleeding, because a prize doesn’t get cut.” *She curls her fingers round your face.* “These I wrote myself, with my own hands, through glass. They’re the only lines on me in my handwriting.” *A breath that is almost a laugh.* “Trust you to find the margin.”`,
      },
      {
        label: "“You hum off-key when you’re happy.”",
        reply: `*She stares at you.* “I do not.” *Then, after a scrupulous pause:* “When?” *You tell her: in the bath, over tea, this morning while she pinned her crescents. The same village lullaby, flat on the third note.* *Colour climbs from her throat to her ears.* “Nobody has ever heard me hum. Heaven wouldn’t have bothered; it wasn’t pretty enough to write.” *She presses her hands to her cheeks, appalled and delighted.* “My mother sang it to me. Flat on the third note. I must have learned it wrong from her.” *She drops her hands and looks at you, unguarded.* “Then that’s hers, and mine, and now yours. Not one note of it is Heaven’s.”`,
      },
    ],
    close: `*She blows out none of the candles. She lies back among the violet cushions and lets you untie the ribbon at her hip yourself, and when she sighs it comes late, in no place any draft would have put it, and she laughs at that, breathless, against your mouth. The mist rolls in over the stone. The scrying sphere burns bright all night. At dawn she is asleep with her cheek on your chest, and in her sleep she hums the village lullaby, slightly off-key.*`,
  },
  {
    id: "xinglan_couture",
    set: "couture",
    title: "A Finger’s Width of Time",
    pages: [
      `*Her wedding robes lie folded on the chest at the foot of the bed with a scholar’s neatness, and she has changed into something that is not, by any reading, a robe. Violet lace cups her breasts, sheer and stitched with tiny stars, held by fine straps that cross her collarbones like lines on a chart; chains of little silver stars and crescents swing across her bare stomach; a garter belt holds up stockings of smoke-violet silk, their tops thick with lace. A thin silver crescent hangs at her throat. She sits on a silver cushion with one fingertip resting at her chin, studying you the way she studies a sky that has started to do something interesting.* “Husband,” she says, trying it again. “Yes. It still scans.”`,
      `*She beckons you closer and takes a lock of her own hair between two fingers, holding it out like evidence.* “Measure it.” *You do, against your hand, without the least idea why.* “Rou measured it against the bedpost the morning after we co-signed. It has grown a finger’s width.” *Her voice is crisp, but she can’t quite keep it level.* “For five hundred years it never grew a hair’s breadth. I cut it once, at a hundred and ten, to see. It was back by morning, exactly as Heaven wanted it.” *She lets the lock fall.* “I’m ageing, {name}. I’ll have lines here one day,” *a touch at the corner of her eye,* “and grey, and bad knees, and then I’ll die. I keep waiting to be frightened. Instead I keep checking the bedpost.”`,
      `*She rolls onto her front among the violet cushions and props herself on her elbows, looking back at you over her shoulder with a smile you have never seen at court. The stockings are gone, kicked somewhere into the candlelight; her bare feet are crossed in the air, a fine silver chain at one ankle, and there is nothing over the long curve of her back but the crossed straps and the lace at her hips, pale and sheer and tied at each side with a small bow.* “Here’s the part I didn’t foresee.” *She swings her feet idly.* “A woman who will grow old can have a child who grows up. For five centuries I couldn’t have carried one; prizes aren’t meant to ripen. Now I can. I worked that out in the bath this morning and had to sit very still for some time.”`,
      `*She rests her chin on her folded arms.* “And then, being me, I read ahead.” *The smile thins, though it doesn’t go.* “Heaven’s Daughter and the villain who refused. Whatever is left of the Script would sell its own ink for a child like that. She’d be the most written girl since the first page.” *The crystal sphere on its stand catches a star and holds it.* “And if she has my eyes, one night when she’s nine the sky will start talking to her. And she’ll come and ask me what it says.” *She looks at you with all the coolness set aside, and you see what she is really asking.* “I’ve rehearsed every answer I can think of. They all sound like Mo Qing.”`,
    ],
    ask: `“If we have a daughter, and one night the stars start talking to her, what do we tell her?”`,
    answers: [
      {
        label: "“All of it, the first night she asks.”",
        reply: `*She lets out a breath she seems to have been holding since the bath.* “All of it.” *She nods, slowly, as if signing something.* “Not a hundred years of silence while she finds it out a page at a time. Not a blindfold.” *Her eyes are bright.* “I loved that old man, and he left me alone with the worst book in the world. She won’t be alone with it. She’ll have both of us on the cushion beside her, reading it aloud and making rude notes in the margin.” *She reaches back and catches your hand.* “And then we’ll tell her she may close it. That’s the part nobody told me. That you can close it.”`,
      },
      {
        label: "“That it’s only weather. Give her the almanac.”",
        reply: `*She laughs, delighted, and rolls onto her side to look at you properly.* “Weather.” *She tries the idea on like a new gown.* “‘It may rain at the second bell, my heart. It may not. Go to sleep.’” *Her smile softens.* “She’d grow up thinking the sky is something farmers consult about barley. She’d be wrong about it at breakfast in front of everyone, and nobody would mind.” *She touches the crescent at her throat.* “That’s the best thing I could give her. A sky with nothing in it but tomorrow’s frost.” *Then, practical:* “She’ll find the Script anyway. She’s ours. But let her find the almanac first.”`,
      },
      {
        label: "“That she may refuse. Her parents did.”",
        reply: `*She is quiet a moment; then her whole face changes.* “Refuse.” *She says it the way she once read the line in the margin, as if she had found it rather than been told it.* “Not ‘Heaven is wicked’. Not ‘the stars are lying’. Only that every page has a margin, and she’s allowed to write in it.” *She folds your hand under her cheek.* “Her mother was written as a prize and wrote ‘refused’ beside it. Her father was written as a villain and refused so hard that Heaven burned the page.” *A small, fierce smile.* “Poor Script. She’ll be insufferable. I can hardly wait.”`,
      },
    ],
    close: `*She doesn’t say yes, or now, or soon. She only reaches back and draws you down beside her, and the rest of the night is unforeseen, line by line. Some time before dawn she murmurs that she has started a new catalogue with a single entry, and refuses to tell you what it is. In the morning Rou finds a fresh notch cut in the bedpost, and beside it, very small, in the Saintess’s hand: ‘One finger’s width. More, please.’*`,
  },
];
