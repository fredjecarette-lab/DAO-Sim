// ---------------------------------------------------------------------------
// CHAPTER I · Ashes of Cloudpeak (Mortal Body → Qi Condensation I) — first hour
// ---------------------------------------------------------------------------

import type { MainStoryChapterDef } from "../../../types/game";

/** Chapter I's flags as the story now reads them (they override MAIN_STORY_FLAG_META). */
export const CH01_FLAGS: Record<string, { label: string; desc: string }> = {
  vow_devour: { label: "The Ledger of Stolen Luck", desc: "You swore to take back every fortune Heaven fed its chosen with other people's lives." },
  lin_yue_anchor_held: { label: "The Tether in Your Fist", desc: "You seized the Script's tether on Lin Yue, so that her death could buy her brother nothing." },
  lin_yue_rescued_by_villain: { label: "The Villain's Rescue", desc: "The ‘demon’ of Cloudpeak saved the hero's sister, and the whole valley heard of it." },
};

export const CH01: MainStoryChapterDef = {
  id: "ch1_ashes_of_cloudpeak",
  chapterNum: 1,
  title: "Chapter I · Ashes of Cloudpeak",
  realmTheme: "Mortal Body → Qi Condensation I",
  unlockSummary: "Fate Sight awakens · Mountain Gate visitors · Herb Terrace & first acupoints",
  beats: [
    {
      id: "ch1_b1",
      title: "Ash Under the Fingernails",
      narrator:
        "The altar is cold under you, there is ash under your fingernails, and the starved body you woke in shakes when it tries to stand. Cloudpeak lies broken all around: toppled halls, weeds in the training yard, a stone tablet where someone chiselled away the founder's name. You run a thumb along the scar in the stone. You know whose name it was. Beneath the flagstones the old Spirit Vein still hums, faint and loyal, like a dog that never stopped waiting at the door. Breathe with it until it remembers you.",
      objectiveLabel: "Meditate 5 times in the ruins",
      objectiveType: "meditates",
      target: 5,
      rewardInsight: 1,
      rewardStones: 40,
      rewardSeeds: { grass: 2 },
    },
    {
      id: "ch1_root",
      title: "The Vein Asks Your Name",
      narrator:
        "A vein does not feed a stranger. On the fifth breath it stops humming and asks the old question: what are you? So you turn Fate Sight inward, on yourself, for the first time since Cloudpeak burned. The root this body was born with is a cracked tea bowl, thin and cloudy, the kind sect examiners dismiss with a sigh. Yours, once, was a sky-wide thing that made old masters set down their cups; a small disciple asked to touch it on her first morning, and you let her. You put that memory down carefully. A root is not a fate. It is soil, and you have grown forests in worse. Choose the element this body will answer to first, and give the vein your true name, quietly enough that Heaven does not hear.",
      objectiveLabel: "Choose your spirit root",
      objectiveType: "did",
      targetId: "root",
      target: 1,
      quick: true,
      opens: ["path"],
      rewardInsight: 1,
      rewardStones: 45,
    },
    {
      id: "ch1_b2",
      title: "Threads of Gold, Red and Black",
      narrator:
        "Once the vein knows you, your eyes open differently. Every living thing trails a thread: the crows on the broken eaves trail grey, and so does the tea-terrace maid climbing the slope with a basket (Su Tang, by the way she gossips to herself), though hers glints whenever she tells a small lie. Your own thread is black. Marked for Correction. Very well. Your halls lie in rubble across the ridge, each with its name scratched off, and the first that will answer you is the old Herb Terrace. Restore it and eat something; a man Heaven has marked should at least face it on a full stomach, and you have no intention of facing it soon.",
      objectiveLabel: "Restore the Herb Terrace (Lv.1) and harvest 2 herbs",
      objectiveType: "harvested",
      target: 2,
      also: [{ objectiveType: "building", target: 1, targetId: "herb_terrace" }],
      opens: ["sect", "garden"],
      rewardInsight: 1,
      rewardStones: 55,
      rewardResources: { copper_ore: 12, spirit_bamboo: 10 },
    },
    {
      id: "ch1_b3",
      title: "The Script Unrolls",
      narrator:
        "This body's meridians are a city after a flood: silted, broken, and every street exactly where you left it. When you force Qi into the first acupoint, the world tears like wet paper. Behind it hangs the Heavenly Script, columns of gold characters written by no hand you can see, describing this era as calmly as a recipe. The genius Lin Feng rises in Azure Mist. His sister dies so that he may awaken in grief. And the villain of Cloudpeak, a nameless upstart, humiliates him three times and dies on the fourth. You have read a story like this before. Last time you tore the page, and the Script burned your sect for it. This time you keep reading.",
      objectiveLabel: "Open 3 acupoints on your meridians",
      objectiveType: "acupoints",
      target: 3,
      opens: ["meridians"],
      rewardInsight: 1,
      rewardStones: 65,
      rewardPills: { qiPill: 1 },
      choices: [
        {
          label: "Vow aloud that no one else will die to feed this story",
          type: "right",
          r: 8,
          d: 0,
          fame: 8,
          setFlag: "vow_unwritten",
          outcomeText:
            "You speak the vow to an empty courtyard, the same words you once said to your first disciples on this stone, before any of them drew a sword. Your voice does not shake. Somewhere far above the clouds, a pen pauses over the page about a sister. A drop of gold ink swells on the nib and falls, and the next line does not come.",
        },
        {
          label: "Swear to take back every fortune Heaven bought with other lives, and keep it",
          type: "demon",
          r: 0,
          d: 8,
          infamy: 6,
          setFlag: "vow_devour",
          outcomeText:
            "Every gold thread in the Script was bought with someone else's: a sister here, a village there, a villain at the end of every chapter. You read it as a ledger now, and you have decided to collect; Cloudpeak has bills of its own. Your black thread darkens like iron cooling in water. Far above, someone feels a debt called in.",
        },
        {
          label: "Learn every line, then play the villain better than its author",
          type: "neutral",
          r: 4,
          d: 4,
          influence: 8,
          setFlag: "vow_villain",
          outcomeText:
            "You smile, and decide to be the most courteous villain this Script has ever cast. You will arrive on cue, bow to the hero, say your lines beautifully, and somehow every trap will close on the hand that set it. A villain who keeps to his cues is the one no one thinks to watch.",
        },
      ],
    },
    {
      id: "ch1_dao",
      title: "Branches of a Dao Already Walked",
      narrator:
        "Insight does not come to you the way it comes to the young. It comes back. A turn of the wrist this body never learned; the name of a meridian art no living sect remembers; the exact grey of the dawn when you first understood why Qi bends around grief. Your Dao was a forest once, and the Correction burned it to the roots with everything else. The roots are still here. Fate Sight shows them under your skin like seams of old gold. Last time you grew it the way every genius does, greedily, in all directions at once, and the Script found every gap. This time you know exactly where the fire came in. Spend what the ruins have given back, and grow one branch, on purpose.",
      objectiveLabel: "Grow one branch of the Dao Tree",
      objectiveType: "did",
      targetId: "dao",
      target: 1,
      quick: true,
      opens: ["dao"],
      rewardInsight: 1,
      rewardStones: 70,
    },
    {
      id: "ch1_b4",
      title: "The Thread That Stayed Black",
      narrator:
        "Your Mountain Gate is two halves of a stone arch and a stair with half its steps missing, but it is still a gate, and people the Script has finished with have a way of finding gates. At dusk a girl in a healer's apron climbs it with a medicine basket hugged to her chest: Lin Yue, Lin Feng's younger sister, run out of the Lin clan's camp with torches behind her. She asks for water, not shelter. You give her both. Later you sit up with your tea and look at her thread. It is red, running far away to her brother's gold like a kite string, and a hand's breadth from her end it has been pulled into a hard black knot. Marked for Correction. The Script has her down to die tonight, so that he can awaken in grief, and the torches will be back before dawn. You set down your tea.",
      objectiveLabel: "Take in your first companion at the Mountain Gate",
      objectiveType: "recruited",
      target: 1,
      // The court's whispers (Living Pulse) start with your first companion: they are hers to overhear.
      opens: ["companions", "pulse"],
      rewardInsight: 1,
      rewardStones: 80,
      rewardHerbs: { grass: 2 },
      choices: [
        {
          label: "Meet the torches on the stair with empty hands, and cut her thread free",
          type: "right",
          r: 10,
          d: 0,
          fame: 8,
          setFlag: "lin_yue_sheltered",
          outcomeText:
            "When the torches climb the stair again, you meet them on the steps with empty hands, in front of the whole valley, and ask them politely to go home. Something in your eyes makes them do it. The knot in her thread loosens, the black running out of it like ink in rain, and in the morning Lin Yue does not let go of your sleeve for an hour.",
        },
        {
          label: "Break the men sent to kill her, and seize the Script's tether on her",
          type: "demon",
          r: 0,
          d: 10,
          infamy: 6,
          setFlag: "lin_yue_anchor_held",
          outcomeText:
            "The three swordsmen paid to make it look like bandits leave their blades on your stair in pieces, and you mention, mildly, that the next man sent up it goes home without his arms. Then you reach into her thread and close your fist round the knot where her brother's luck is tied. While you hold it, her death buys him nothing, and the Script has no reason left to spend her. She sleeps through all of it.",
        },
        {
          label: "Rescue her with your gentlest smile, and let the valley tell the tale",
          type: "neutral",
          r: 5,
          d: 5,
          influence: 8,
          setFlag: "lin_yue_rescued_by_villain",
          outcomeText:
            "You turn the torches back with your gentlest smile, and by morning every tea house in the valley says the ‘demon’ of Cloudpeak saved Lin Feng's sister. The Script's tragic evening curdles into an awkward one. Lin Yue decides that the valley's demon is the kindest man alive, and you find you cannot quite argue with her.",
        },
      ],
    },
    {
      id: "ch1_b5",
      title: "The Woman Who Came to Watch",
      narrator:
        "A red parasol arrives at your broken gate the next morning. Ye Wan'er of the Crimson Moon folds it, studies your borrowed face, and laughs. “The valley calls you a gentle young master. I have killed gentle young masters. You are not one.” She tilts her head. “And you have someone's great-grandfather's eyes. Whose are they?” Her thread is grey and perfectly calm (no Script binds her), and she has come for the best seat in the house. Talk with your people; learn who believes the mask, and who likes what is under it.",
      objectiveLabel: "Hold 2 conversations with companions",
      objectiveType: "chats",
      target: 2,
      rewardInsight: 1,
      rewardStones: 90,
      rewardResources: { beast_hide: 8, spirit_ink: 6 },
      variants: [
        {
          flag: "lin_yue_sheltered",
          narrator:
            "A red parasol arrives at your broken gate the next morning. Ye Wan'er of the Crimson Moon folds it, studies your borrowed face, and laughs. “Half the valley watched you meet those torches with empty hands. Gentle young masters don't do that. They hide behind their guards.” She tilts her head. “And you have someone's great-grandfather's eyes. Whose are they?” Her thread is grey and perfectly calm (no Script binds her), and she has come for the best seat in the house. Talk with your people; learn who believes the mask, and who likes what is under it.",
        },
        {
          flag: "lin_yue_anchor_held",
          narrator:
            "A red parasol arrives at your broken gate the next morning. Ye Wan'er of the Crimson Moon folds it, steps over a piece of someone's sword, and laughs. “Three Lin clan swordsmen came down your stair last night carrying their blades in pieces, and not one would say what you did. The valley calls you a gentle young master. You are not one.” She tilts her head. “But you only broke the ones who came to kill a girl. Interesting.” Her thread is grey and perfectly calm (no Script binds her), and she has come for the best seat in the house. Talk with your people; learn who believes the mask, and who likes what is under it.",
        },
        {
          flag: "lin_yue_rescued_by_villain",
          narrator:
            "A red parasol arrives at your broken gate the next morning. Ye Wan'er of the Crimson Moon folds it, studies your borrowed face, and laughs. “The tea houses are calling you the kindest demon in the provinces. I came to see which half is the lie.” She looks a little longer. “Neither, it seems. And you have someone's great-grandfather's eyes.” Her thread is grey and perfectly calm (no Script binds her), and she has come for the best seat in the house. Talk with your people; learn who believes the mask, and who likes what is under it.",
        },
      ],
    },
    {
      id: "ch1_b6",
      title: "First Breath of Qi",
      narrator:
        "The vein answers you at last. Qi pours through your new meridians in a cold, bright flood, and the mortal shell cracks like an eggshell. Far away in Azure Mist, a ring on a young man's finger grows warm, and an old voice inside it mutters, “Something has come back that should not have.” Your black thread does not fade. But now it hums, like a blade that has found its scabbard.",
      objectiveLabel: "Break through to Qi Condensation I",
      objectiveType: "realm",
      target: 1,
      rewardInsight: 2,
      rewardStones: 120,
      rewardPills: { qiPill: 1 },
      rewardSeeds: { lotus: 1 },
      variants: [
        {
          flag: "vow_unwritten",
          narrator:
            "The vein answers you at last. Qi pours through your new meridians in a cold, bright flood, and the mortal shell cracks like an eggshell. Far away in Azure Mist, a ring on a young man's finger grows warm, and an old voice inside it mutters, “Something has come back that should not have.” Your black thread does not fade. But the vow you spoke in the courtyard sits in it now like a knot in a bowstring, and when the Qi settles, it hums, like a blade that has found its scabbard and remembers why it was drawn.",
        },
        {
          flag: "vow_devour",
          narrator:
            "The vein answers you at last. Qi pours through your new meridians in a cold, bright flood, and the mortal shell cracks like an eggshell. Far away in Azure Mist, a ring on a young man's finger grows warm, and an old voice inside it mutters, “Something has come back that should not have.” It is right to be afraid. You have a ledger now, and the ring is the first line on it. Your black thread does not fade. It hums, like a blade that has found its scabbard and is in no hurry to stay there.",
        },
        {
          flag: "vow_villain",
          narrator:
            "The vein answers you at last. Qi pours through your new meridians in a cold, bright flood, and the mortal shell cracks like an eggshell. Far away in Azure Mist, a ring on a young man's finger grows warm, and an old voice inside it mutters, “Something has come back that should not have.” You straighten your borrowed sleeves and practise a gentle smile in the reflection of a rain barrel. A villain must look the part. Your black thread does not fade. But now it hums, like a blade that has found its scabbard.",
        },
      ],
    },
  ],
};
