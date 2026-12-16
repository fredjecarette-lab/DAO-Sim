import type { RealmNightDef } from "./types";

/** Fairy Yun Xi’s nights in the Pavilion of the Breathing Mist (Azure Mist Spirit Valley). */
export const REALM_NIGHTS_YUNXI: RealmNightDef[] = [
  /* ---------------------------------------------------------------- robe: the girl who wanted the sea */
  {
    id: "yunxi_robe",
    set: "robe",
    title: "The Line She Drew",
    pages: [
      `*The last petitioner has gone down the hundred and eight terraces, and the guardian has gone behind her screen.* *When Yun Xi comes out again she has taken down the knot she has worn for a century. Eleven silver pins lie in a row on the lacquer table; only one small lotus pin is left in her hair, holding nothing much.* *Her hair falls black and straight to her hips. Her gown is the pale green of still water, so fine the lamplight passes through its sleeves, slipping from both shoulders and caught at the waist by a sash of white lotuses and looping strings of pearl.* *She settles on the daybed beneath the round window, where the moon sits in the lattice like a coin, and winds one lock of hair slowly round her finger.* “Do not stare, {name}. Or do. I have not decided which I prefer.”`,
      `*Incense threads up from the little bronze burner on the side table. She watches it rather than you.* “You have seen me in the spring. The spring belongs to the valley. This room is mine, and no one has seen me unpinned in it since I was twenty.” *She tugs the lock of hair straight and lets it go.* “I was a terrace girl, you know. A loud one. I raced the walls faster than both my brothers and was scolded for it twice a week. My elder brother, Qiao, owned a book about the eastern sea with all its pictures torn out, and we read it until the binding gave. He swore he would take me to see the tide once the lotus harvest was in.” *A small, dry smile.* “That was the year the rain did not come.”`,
      `*She rises, gathers her long skirts in one hand and goes out onto the balcony, where she kneels on a cushion at the carved rail with her back to you, one bare foot showing beneath the lace hem.* *The night is blue and enormous. Far down the valley, past the last lamp, lies the place where the mist stops.* “The families say I drew the line at the valley mouth to keep the world out.” *Her hand rests on the rail.* “I drew it the night I buried Qiao. I walked to the mouth of the valley in my mourning white and found that I wanted to keep walking, east, until I reached water no one had to beg for. So I drew a line with one finger, and told it never to let me across.”`,
      `*She looks back at you over her bare shoulder, and her face in the lantern light is not serene at all.* “It held for a hundred years. I made it hold. The valley needed a guardian, and a guardian who longs for the sea is a guardian who leaves.” *The mist curls in under the curtains and pools about her knees like a cat that has been waiting.* “Then you climbed my stair, and the line began to creep up the Cloudpeak road without my leave. Forty paces now. I measure it with my own feet when I cannot sleep.” *She turns back to the dark valley, and her voice drops.* “I am not afraid it will break, {name}. I am afraid that when it does, I will be glad.”`,
    ],
    ask: "“That girl wanted the sea so badly she had to be locked in by her own hand. Tell me truly: do you want her let out, or would you rather keep the guardian who never asks for anything?”",
    answers: [
      {
        label: "Offer to walk her across the line tonight",
        reply: `*She laughs, low and startled, and for a moment she looks exactly twenty.* “Tonight? In this?” *She plucks at the sheer sleeve.* “Elder Sister Qing would die on the spot, and then I should have to bury her, and I have buried enough.” *She sobers, and considers it properly.* “Not tonight. Tonight the door is shut and you are on my side of it, and I find the sea can wait one more night after a hundred years.” *Her fingers find yours on the rail.* “But I will hold you to the walking. The first step must be mine; the line is mine. And when we reach the water, you will not watch my face. Qiao always said I wept at beautiful things.”`,
      },
      {
        label: "Say you want both, the guardian and the girl",
        reply: `“Both.” *She tilts her head, the way she weighs a petition she suspects of being greedy.* “Very well. You may have the guardian by day. She is restful, the valley says, and pours an excellent cup.” *She reaches up and draws out the last lotus pin, and her hair slides loose over her shoulders.* “The girl is worse company. She talks with her mouth full. She has cold feet. She will want to know every shore you have ever stood on, and she will not be patient about it.” *The pin clicks onto the rail beside the incense.* “She has also, I think, wanted you for rather longer than the guardian has. Be kind to her. She is out of practice.”`,
      },
      {
        label: "Ask what Qiao would have made of you",
        reply: `*She is quiet so long that the incense stick burns down a finger’s width.* “He would have hated you for a week. He hated every boy who looked at me twice.” *A breath that is almost a laugh.* “Then he would have challenged you to race the walls, and lost, and made you tell him about the sea until dawn.” *Her thumb moves on the rail.* “In the last week he gave me his share of the water and swore he had drunk at the spring. He was a terrible liar. I knew, and I drank it anyway.” *She looks at you.* “That is why I cannot bear to be lied to kindly. You asked about him, not the drought. Everyone asks about the drought.”`,
      },
    ],
    close: `*She comes in from the balcony and leaves the window open, so the mist can follow. It draws the bed-curtains shut behind her without being asked, and for once she does not scold it.* *Much later the lamps gutter out one by one. At dawn she is asleep with her cold feet tucked against your shins, her hair everywhere, the twelve silver pins forgotten on the table.* *Far down the valley, the line where the mist ends has crept one more pace up the Cloudpeak road.*`,
  },

  /* ---------------------------------------------------------------- silk: the anger she kept cold */
  {
    id: "yunxi_silk",
    set: "silk",
    title: "What Was Kept Cold",
    pages: [
      `*Since the pact the guardian’s chamber has lost its walls. The screens stand open on three sides, vines trail from the eaves, and the moon hangs over the misted peaks so close and white it might be one of her lamps.* *Yun Xi lies on her stomach across the silk bedding among a drift of embroidered cushions, chin on her folded arms, her bare feet crossed in the air behind her and idly swinging.* *She has kept on the silver diadem of her court, its jade lotus at her brow, and below it nothing a guardian should wear: white lace cupped close and strung with pearls along the straps, and a scrap of lace at her hips tied with two pale ribbons a single tug would undo.* “You are looking at the ribbons.” *She does not sound displeased.* “I tied them so. Sit. I have something to say before I lose my nerve.”`,
      `*Candles burn on the mossy ledge beside the bed, and mist from the spring below curls up through their light like smoke.* “When we swore the pact in the deepest pool, your hand over mine in the water, something in me moved that has not moved in a hundred years. Not desire. I know desire now; you saw to that.” *A faint colour climbs her throat.* “Something colder. I have been trying to name it for a month.” *Her swinging feet go still.* “In the drought I climbed to Azure Peak to beg grain for the valley. Three days on their stair. On the third a disciple younger than I was came down with one bowl of rice, for ‘the girl’, not for the valley, and said the elders were in seclusion. I carried it home in both hands. My mother had died while I was gone.”`,
      `*She pushes herself up and sits back on her heels, turned half away, and looks at you over her shoulder.* *In the moonlight the lace has gone the green of lotus water. Her hair falls black down a spine you have learned by touch, and the diadem’s tassel trembles at her ear.* “I did not eat the rice. I poured it into the grave. Then I went down to the spring and swore to keep the valley, and do you know what I thought, kneeling there with my hand in the water? Not of the families.” *Her voice does not rise. The candle flames lean away from her all the same.* “I thought: no one will ever make me climb a stair again. They will climb to me. The custom is older than I am. I made it mine out of spite.”`,
      `“For eighty years I was civil to Azure Peak. I taught their little saintess the mist-step. I poured their envoys tea and let them call it friendship, because the valley needed their roads.” *Her hand closes on the silk.* “It was anger, {name}. All of it. A century of anger, kept so cold it passed for patience. Everyone calls me serene. The Demoness calls me a glacier with good posture, and I have never forgiven her for being right.” *She breathes out, and frost blooms on the sheet beneath her palm, and melts at once.* “Since the pact it thaws. It wants to be warm. It wants to be felt, and I do not know what I become if I let it.”`,
    ],
    ask: "“If I let it thaw, all of it, a century of it, will you still want what comes out of the ice? Or should I go on being the Fairy everyone finds so restful?”",
    answers: [
      {
        label: "Let it thaw. You will hold her through the flood",
        reply: `“A flood.” *She says it as if tasting an unfamiliar tea.* “The valley has never seen me weep. Elder Sister Qing will think I have caught a fever.” *Then she stops arguing.* *The candles gutter. Outside, the mist goes roaring down the hundred and eight terraces like weather, and the guardian of Azure Mist presses her face into your shoulder and cries, hot and furious and graceless, for the first time since she was twenty.* *It takes a long while.* “There,” *she says at last, hoarse.* “That was for my mother. The rest can come a little at a time. I have centuries, and so, I think, do you.”`,
      },
      {
        label: "Offer to bring Azure Peak to its knees",
        reply: `“No.” *It comes at once, and very cold.* “That is precisely what I must not let you do. If you burn their stair for me, I shall have handed you my anger to carry, the way I handed the valley my grief, and I shall be serene again, and empty again, and you will be the one who is cruel.” *She softens by a degree.* “Besides, half that sect never knew. The disciple with the bowl is an old man now. Every new year a jar of pickled plums comes up my terraces with no name on it. I have never opened one.” *She considers the dark.* “Perhaps I will. Perhaps that is braver than fire.”`,
      },
      {
        label: "Ask what she would have said on that stair",
        reply: `*She turns towards the north, where Azure Peak stands somewhere beyond the dark, and says it aloud.* “You let my mother die so that your elders would not be disturbed. I hope your tea is bitter for a thousand years.” *The mist over every terrace jumps like a startled cat.* *Yun Xi claps a hand over her mouth. Her shoulders shake.* “Oh. That was very rude. A century of composing, and it came out like a terrace girl’s curse.” *She lowers the hand, and her eyes are bright and wet and astonished.* “It felt wonderful. Do not ask me to do it again. Only hold me while I find out what I feel, now that it is said.”`,
      },
    ],
    close: `*She reaches back without looking and pulls one of the pale ribbons herself.* “You were staring at it,” *she says.* “I could not bear the suspense.” *The candles burn down. The mist, for once, does not draw the curtains; she tells it not to, and it obeys.* *Near dawn you wake to find her sitting up in the grey light, the diadem set aside, a jar of pickled plums open on the ledge. She is eating one, slowly, and frowning at how good it is.*`,
  },

  /* ---------------------------------------------------------------- couture: a daughter for the sixty-first terrace */
  {
    id: "yunxi_couture",
    set: "couture",
    title: "The Sixty-First Terrace",
    pages: [
      `*Below the guardian’s chamber, where the spring’s overflow pools among the lotuses, there is a swing that was not there last month.* *It hangs from the old beam on two silver ropes, its seat carved of pale green jade and heaped with a cushion, and lanterns sway on the ropes like small moons beside the real one.* *Yun Xi sits on it in nothing a husband could call modest: a bodice of silver-white lace, stitched like frost on a leaf, with fine pearl chains swinging across her bare middle; lace shorts cut high at the hips; sheer stockings gartered at the thigh, their lace tops pale against her skin.* *One foot is tucked beneath her. The other dangles, and her stockinged toe stirs the dark water among the lotuses.* “Push me,” *she says.* “Gently. I am a hundred and twenty, and a married woman.”`,
      `*You push. She rises over the pool and swings back, rises and falls, and at the top of every arc she laughs, the loud terrace laugh she hid for a century.* “My brothers hung a swing like this over our pool on the sixty-first terrace. Qiao cut the ropes too long, and I went into the water every third push.” *The lanterns rock on their ropes.* “I had the carpenters copy it from memory. I told them it was for the guardian’s health.” *She drags her toe through the water to slow herself, and the swing turns lazily to face you.* “The sixty-first terrace passes from mother to daughter, husband. It has had no daughter in a hundred years. I gave it to Cloudpeak so that no one would ever have to say so aloud.”`,
      `*She slips from the swing and walks up through the candles to the jade dressing table by the rail, and leans there on both hands with her back to you, looking at herself in the gilt mirror.* *From behind she is all fine straps: two of pale green silk crossing her shoulder blades, a line of pearls running down her spine to the band at her waist, white lace at her hips, and garters drawing the stockings taut down the backs of her thighs.* *She meets your eyes in the glass.* “I have raised two children, {name}. One I lost to a ring, and I watched it happen, and called it growing up. The other braids my hair when she visits.” *Her fingers flatten on the cool jade.* “I should like a third. My own. Ours.”`,
      `“There. I have said it into a mirror, which is cowardly, but it is said.” *The mist climbs the steps from the pool and laps at her ankles, as it does when she is frightened and will not admit it.* “It is not the birth I fear. It is the ink. Heaven wrote me a bride’s thread to a boy I bandaged. It wrote Little Yue a black knot. Every child I have ever loved, it had already written before I could teach them their letters.” *She turns from the mirror at last and leans back against the table to face you, the candlelight running down her stockings.* “And she would be yours. Heaven hates you, husband. It would write her very, very carefully.”`,
    ],
    ask: "“If there is ever a girl on the sixty-first terrace again, promise me one thing first: that no one writes her. Not Heaven, not the valley, and not you either, husband.”",
    answers: [
      {
        label: "Promise her thread will be hers to tie",
        reply: `“Hers to tie.” *She repeats it slowly, as she repeated her oath at the spring.* “Even if she ties it to someone dreadful? A boy with a whispering ring? A sword-saint with no name? A demoness’s grandson?” *A faint, wry smile.* “Yes. That is the promise. I shall hate it, and keep it.” *She holds out her hand, palm up, the pact’s lotus glowing on her wrist.* “And one thing more. On the day she is born, you will tell me the colour of her thread. Once. After that, never again. A mother should know once. Then she should have to ask her daughter, like everyone else.”`,
      },
      {
        label: "Tell her she won’t raise this one afraid",
        reply: `“Afraid.” *She looks down at the pool, at the swing still turning on its ropes.* “That was the whole of it, with Feng’er. Two exiles on my stair, and I was so frightened of what the world would do to them that I never let him fall. Not once. Then something offered to catch him, and he had never learned that falling is survivable.” *She lets out a long breath.* “This one may fall into the pool every third push.” *Her eyes come back to you, bright.* “I shall cut the ropes too long on purpose. And when she comes up spluttering, I shall laugh at her, and then I shall dry her hair.”`,
      },
      {
        label: "Say she’ll race the terrace walls, like her mother",
        reply: `“Like her mother.” *Colour rises from her lace collar to her ears.* “And be scolded for it twice a week? No. Not scolded. Raced. I shall race her myself, along the walls, in front of the whole valley, and lose with tremendous dignity.” *She sinks onto the edge of the table, smiling at nothing.* “Do you know what I want most? Not an heir for the pavilion. A girl who is never once called the Fairy. Only Yun something, of the sixty-first terrace, loud and muddy and late for supper.” *Her voice softens.* “Who wants the sea, and simply goes.”`,
      },
    ],
    close: `*She takes your hand and draws you past the mirror, and the candles bow as she passes, and the mist lets the curtains fall without being told.* *Behind you the empty swing turns slowly on its silver ropes above the lotuses.* *At dawn the families on the sixty-first terrace find the moss pulled back from the old footings of the Yun house, and a new lotus stake driven in beside them. No one asks who put it there. Granny Wen sends up eggs.*`,
  },
];
