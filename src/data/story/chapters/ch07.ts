// ---------------------------------------------------------------------------
// CHAPTER VII · Ash and Iron (Nascent Soul → Soul Transformation) — days 4–8
// ---------------------------------------------------------------------------

import type { MainStoryChapterDef } from "../../../types/game";

export const CH07: MainStoryChapterDef = {
  id: "ch7_ash_and_iron",
  chapterNum: 7,
  title: "Chapter VII · Ash and Iron",
  realmTheme: "Nascent Soul → Soul Transformation · Ashen Blade Wastes",
  unlockSummary: "Ashen Blade Wastes · Volcanic forges · The war-god's last campaign",
  beats: [
    {
      id: "ch7_b1",
      title: "The War-God Remembers",
      narrator:
        "Duan Lie remembers being a god. At seventeen the Script handed him the memories of a war-deity who died ten thousand battles ago, and since then every army he leads is larger on the morning after a victory; nobody counts the villages that emptied to fill it. He is twenty-four, broad as a gatehouse, and wakes every morning reaching for a spear that hung on a wall ten thousand years before he was born. Now he has named the Sovereign of Cloudpeak a demon and marched into the Ashen Blade Wastes to unite its twelve mercenary banners against you. Through Fate Sight his thread is not gold but molten bronze, wrapped around a battlefield that does not exist yet. He has already written your defeat; he simply has not fought it.",
      objectiveLabel: "Reach Nascent Soul, Layer 3 and recruit 7 companions",
      objectiveType: "layer",
      target: 57,
      more: 2,
      also: [{ objectiveType: "recruited", target: 7 }],
      rewardInsight: 2,
      rewardStones: 1800,
      rewardResources: { demon_core: 6, ironwood: 12 },
    },
    {
      id: "ch7_b2",
      title: "Forge-Mistress of the Volcano",
      narrator:
        "Yan Ming runs the last free forge in the Wastes, inside a volcano, and refuses to arm either side of a war she calls 'two boys shouting'. She changes her mind when you sketch, on the back of her own invoice, a blade folded in a way no smith alive has seen, and ask how she would temper it. She stares. “My grandmother's grandmother sang about that fold,” she says. “The song said the man who invented it died when the old mountain burned.” Then her laugh is as loud as her bellows. “Finally, a customer with taste.” She moves into your Artifact Forge the same week, bringing her own anvil and a great many opinions about your furnace.",
      variants: [
        {
          flag: "frost_sword_taken",
          narrator:
            "Yan Ming runs the last free forge in the Wastes, inside a volcano, and refuses to arm either side of a war she calls 'two boys shouting'. She changes her mind when she sees the Frost Emperor's sword at your hip. She asks to hold it, turns it in the furnace light, and stops talking, which for Yan Ming is an event. “This fold,” she says. “My grandmother's grandmother sang about it. The song said the man who invented it died when the old mountain burned, and his student carried it north.” She looks from the fold to your hands and back, twice, then laughs as loud as her bellows. “Finally, a customer with taste.” She moves into your Artifact Forge the same week, bringing her own anvil and a great many opinions about your furnace.",
        },
        {
          flag: "ch6_sword_to_ying_xue",
          narrator:
            "Yan Ming runs the last free forge in the Wastes, inside a volcano, and refuses to arm either side of a war she calls 'two boys shouting'. She changes her mind when Ying Xue lets her hold the Frost Emperor's sword. She turns it in the furnace light and, for once, has nothing to say. “This fold. My grandmother's grandmother sang about it. The man who invented it died when the old mountain burned.” Ying Xue, saying nothing, looks at you. You sketch the fold on the back of Yan Ming's invoice, faster than she can follow, and her laugh is as loud as her bellows. “Finally, a customer with taste.” She moves into your Artifact Forge the same week, with her own anvil and a great many opinions about your furnace.",
        },
      ],
      objectiveLabel: "Artifact Forge Lv.4 and forge 12 artifacts in total",
      objectiveType: "forged",
      target: 12,
      more: 2,
      also: [{ objectiveType: "building", target: 4, targetId: "artifact_forge" }],
      rewardInsight: 2,
      rewardStones: 1900,
      rewardResources: { starsteel: 14, earth_marrow: 4 },
    },
    {
      id: "ch7_b3",
      title: "The Iron Mountain",
      narrator:
        "Between Duan Lie's legions and your border lies a single pass, and in it stands a single man: Tie Shan, the Iron Mountain, who has held one wall or another for thirty years against everyone. Yan Feiyan rides out to meet his old comrade, and the two grey veterans drink an entire night away in the snow. By morning Tie Shan has decided that a sect master the whole world calls a demon, who feeds soldiers before he recruits them, is worth holding a pass for. Open your Mountain Gate to the Wastes.",
      variants: [
        {
          flag: "qin_haoran_exploited",
          narrator:
            "Between Duan Lie's legions and your border lies a single pass, and in it stands a single man: Tie Shan, the Iron Mountain, who has held one wall or another for thirty years against everyone. Yan Feiyan rides out to meet his old comrade, and the two grey veterans drink an entire night away in the snow. At dawn a third rider joins them: Qin Haoran, once Heaven's destined consort, sent by his life-debt and carrying his destiny like a lantern pointed south. A hero of the Script, holding a pass for its villain. Tie Shan decides that any sect master who can make that happen is worth holding a pass for. Open your Mountain Gate to the Wastes.",
        },
        {
          flag: "qin_haoran_harvested",
          narrator:
            "Between Duan Lie's legions and your border lies a single pass, and in it stands a single man: Tie Shan, the Iron Mountain, who has held one wall or another for thirty years against everyone. Yan Feiyan rides out to meet his old comrade, and the two grey veterans drink an entire night away in the snow. The courier who brings them more wine is Qin Haoran, ordinary now and serving at a border fort, who has walked two days to say the pass is worth holding and that the villain of Cloudpeak paid his wages on time. By morning Tie Shan has decided the same. Open your Mountain Gate to the Wastes.",
        },
      ],
      objectiveLabel: "Mountain Gate Lv.3 and reach Combat Lv.44",
      objectiveType: "building",
      targetId: "grand_gate",
      target: 3,
      also: [{ objectiveType: "combat_level", target: 44, more: 2 }],
      rewardInsight: 2,
      rewardStones: 2000,
      rewardScrolls: { thunderWard: 1, lightningScroll: 2 },
    },
    {
      id: "ch7_b4",
      title: "The Dugu Blood Trial",
      narrator:
        "Dugu Xue is the only survivor of the Dugu clan's blood trial, where a hundred cousins fought until one remained so that the clan could hand Heaven a perfect bride for its war-god. The Script has written her as Duan Lie's sword-wife. She has other plans. She walks into your camp at midnight with her sword drawn and announces that she will follow no one she has not failed to kill. “He is strong,” she says of the war-god. “You are something else. I want to know what.” Her thread is red, but it is not tied to him; it is tied to her own blade.",
      objectiveLabel: "Open 36 acupoints",
      objectiveType: "acupoints",
      target: 36,
      more: 3,
      rewardInsight: 2,
      rewardStones: 2150,
      rewardPills: { flameCorePill: 1, meridianPill: 1 },
      choices: [
        {
          label: "Fight her till dawn and never once strike to kill",
          type: "right",
          r: 12,
          d: 0,
          fame: 14,
          setFlag: "dugu_xue_tempered",
          outcomeText:
            "You fight until dawn and never once strike to kill. Every cut she aims at your heart, you turn aside toward nothing. She is furious, then curious, then, at sunrise, quiet, looking at her own blade as if it had learned a word she does not know. “Again tomorrow,” she says, which from her is a vow.",
        },
        {
          label: "Give her the real fight, all the way to the edge, and win it",
          type: "demon",
          r: 0,
          d: 14,
          infamy: 12,
          setFlag: "dugu_xue_blooded",
          outcomeText:
            "No holding back, no courtesy: the fight her clan's trial only pretended to be. You both bleed. She falls to one knee and you do not, and you tell her so, bluntly, with your blade at her throat. She laughs, delighted, as if she has found the only other person alive who speaks her language. Yan Ming, woken by the noise, stitches you both and calls you idiots.",
        },
        {
          label: "Lose the first exchange on purpose, and let her see you do it",
          type: "neutral",
          r: 6,
          d: 8,
          influence: 12,
          setFlag: "dugu_xue_intrigued",
          outcomeText:
            "You let her nick your sleeve, and bow. She sees the feint at once, and it fascinates her more than any victory could: a man that strong, choosing to lose, for reasons she cannot read. She sheathes her sword and follows you, purely to find out what else you are hiding. You suspect it will take her years.",
        },
        {
          label: "Show her the page where the Script wed her to Duan Lie",
          type: "neutral",
          r: 7,
          d: 6,
          influence: 12,
          setFlag: "ch7_dugu_xue_page_read",
          outcomeText:
            "You do not draw. You lay a hand on her blade and let her see through your Fate Sight: the page, the hundred cousins written in as kindling, her name in the margin beside his as a prize. Dugu Xue reads it twice. Then she turns, very slowly, and points her sword at the sky. “That one,” she says. “I want to fight that one.”",
        },
      ],
    },
    {
      id: "ch7_b5",
      title: "The Field of Empty Banners",
      narrator:
        "The war-god's great battle comes on the day the Script appointed, on the plain it appointed, and Duan Lie leads twelve banners onto it in perfect order. Your army is not there. War-Queen Feng Ling, who conquered those twelve banners in the first place, has spent the week listening to Xie Wuyou explain exactly whose war this is and whose sons it would spend, and when the horns sound, her mercenaries simply turn around and go home. The reincarnated god of war stands alone on a field of dropped flags. Then he sees you, and his borrowed memories stir. “I know you,” he says. “There was a wall, and snow on it. I held the left gate, and you held the night.” He lowers his spear, shaking. “They told me you were the demon.”",
      variants: [
        {
          flag: "dugu_xue_tempered",
          narrator:
            "The war-god's great battle comes on the day the Script appointed, on the plain it appointed, and Duan Lie leads twelve banners onto it in perfect order. Your army is not there. War-Queen Feng Ling has spent the week listening to Xie Wuyou explain whose sons this war would spend, and when the horns sound, her mercenaries simply go home. Dugu Xue, the sword-wife the Script promised him, walks out alone instead, and disarms him without a drop of blood, the way you taught her. On his knees, the god of war looks past her to you, and his borrowed memories stir. “I know you. There was a wall, and snow on it. I held the left gate, and you held the night.” His voice breaks. “They told me you were the demon.”",
        },
        {
          flag: "dugu_xue_blooded",
          narrator:
            "The war-god's great battle comes on the day the Script appointed, on the plain it appointed, and Duan Lie leads twelve banners onto it in perfect order. Your army is not there. War-Queen Feng Ling has spent the week listening to Xie Wuyou explain whose sons this war would spend, and when the horns sound, her mercenaries simply go home. Only Dugu Xue meets him, the sword-wife the Script promised him, still wearing your stitches and grinning like a wolf. He looks past her to you, and his borrowed memories stir. “I know you,” he whispers. “There was a wall, and snow on it. I held the left gate, and you held the night.” His spear dips. “They told me you were the demon.”",
        },
        {
          flag: "ch7_dugu_xue_page_read",
          narrator:
            "The war-god's great battle comes on the day the Script appointed, on the plain it appointed, and Duan Lie leads twelve banners onto it in perfect order. Your army is not there. War-Queen Feng Ling has spent the week listening to Xie Wuyou explain whose sons this war would spend, and when the horns sound, her mercenaries simply go home. Dugu Xue rides out alone, sword pointed at the sky, and reads him his own page aloud: the cousins, the villages, the bride as a prize. The god of war hears it to the end. Then he sees you, and his borrowed memories stir. “I know you. There was a wall, and snow on it. I held the left gate, and you held the night.” His spear falls. “They told me you were the demon.”",
        },
      ],
      objectiveLabel: "Resolve 6 domains (Ashen Blade Wastes)",
      objectiveType: "conquered",
      targetId: "ashen_blade_wastes",
      target: 6,
      rewardInsight: 2,
      rewardStones: 2300,
      rewardResources: { dragon_scale: 8, demon_core: 8 },
      choices: [
        {
          label: "Lay his borrowed memories to rest, and send his soldiers home to plough",
          type: "right",
          r: 14,
          d: 0,
          fame: 18,
          setFlag: "duan_lie_released",
          outcomeText:
            "You put two fingers to his brow and the bronze thread uncoils. Ten thousand remembered battles, and the old comrade at the left gate, finally rest. Duan Lie, a young man again, asks what people do when there is no war. You tell him to try farming. The twelve banners go home to their villages, and for once the villages are still there.",
        },
        {
          label: "Take his ten thousand battles; the dead paid for them, not him",
          type: "demon",
          r: 0,
          d: 16,
          infamy: 16,
          setFlag: "duan_lie_harvested",
          outcomeText:
            "“You did not earn those,” you tell him, and take them. The war-god's fortune pours into your soul, every victory the Script bought with someone's son, and you keep all of it: Cloudpeak has a sky to fight. He kneels, mortal and alive and lighter than he has been since seventeen. Feng Ling watches you with open hunger. The Wastes have never seen a war end like this.",
        },
        {
          label: "Give the war-god a real enemy: the sky that used him",
          type: "neutral",
          r: 7,
          d: 8,
          influence: 16,
          setFlag: "duan_lie_exploited",
          outcomeText:
            "You show him who wrote his battles, and who paid for them. Then you offer him a war worth fighting, against the hand behind the clouds. Duan Lie swears his spear to Cloudpeak for the second time in ten thousand years, never quite noticing that you chose his battlefield before he did. The Script's war-god now drills under the villain's banner.",
        },
      ],
    },
    {
      id: "ch7_b6",
      title: "An Invitation in Black Lacquer",
      narrator:
        "Your soul transforms in the ash of the battlefield, and in the heat of it another memory surfaces, small and exact: the young disciple with the torch was the first you ever taught, and on his first morning he asked you how long a man could live if he never stopped climbing. You laughed, and never answered. When you open your own eyes, an envoy in white is kneeling at the edge of camp, holding a box of black lacquer. Inside is an invitation from Cardinal Yin of the Upper Tribunal, Patriarch Cang's enforcer, to attend a coronation in the Velvet Abyss. Feng Ling reads it over your shoulder and laughs. “Whose coronation?” The invitation does not say.",
      variants: [
        {
          flag: "correction_devoured",
          narrator:
            "Your soul transforms in the ash of the battlefield, and the word sealed in your black-gold core burns hot enough to scorch the ground. Heaven has not tried another Correction since you ate the first; it has been sending envoys instead. In the heat another memory surfaces: the young disciple with the torch was the first you ever taught, and on his first morning he asked you how long a man could live if he never stopped climbing. You laughed, and never answered. When you open your own eyes, an envoy in white is kneeling at the edge of camp, holding a box of black lacquer: an invitation from Cardinal Yin of the Upper Tribunal, Patriarch Cang's enforcer, to a coronation in the Velvet Abyss. Feng Ling reads it over your shoulder and laughs. “Whose coronation?” The invitation does not say.",
        },
        {
          flag: "correction_shielded",
          narrator:
            "Your soul transforms in the ash of the battlefield, and the scar the first Correction left in your core aches like an old wound before snow. The sky has grown afraid of you; the lightning that comes this time is twice as thick, and aimed not at you but at the tents behind you. You catch every stroke. In the heat of it a memory surfaces: the young disciple with the torch was the first you ever taught, and he once asked you how long a man could live if he never stopped climbing. You never answered. When you open your own eyes, an envoy in white is kneeling at the edge of camp, holding a box of black lacquer: an invitation from Cardinal Yin of the Upper Tribunal, Patriarch Cang's enforcer, to a coronation in the Velvet Abyss. Feng Ling laughs. “Whose coronation?” The invitation does not say.",
        },
        {
          flag: "correction_inverted",
          narrator:
            "Your soul transforms in the ash of the battlefield, and the sky, still waiting for the knife it ordered at your Golden Core, tries again: three threads in your camp flicker black at once. The one it chose last time walks among them before you can move, saying quietly what the pen is doing, and the black fades. In the heat of it a memory surfaces: the young disciple with the torch was the first you ever taught, and he once asked you how long a man could live if he never stopped climbing. You never answered. When you open your own eyes, an envoy in white is kneeling at the edge of camp with a box of black lacquer: an invitation from Cardinal Yin of the Upper Tribunal, Patriarch Cang's enforcer, to a coronation in the Velvet Abyss. Feng Ling laughs. “Whose coronation?” The invitation does not say.",
        },
      ],
      objectiveLabel: "Break through to Soul Transformation",
      objectiveType: "realm",
      target: 7,
      more: 1,
      rewardInsight: 3,
      rewardStones: 2500,
      rewardResources: { void_essence: 4, immortal_wood: 4 },
    },
  ],
};

/** Display names for this chapter's flags (new ones, and overrides where the old wording read too dark). */
export const CH07_FLAGS: Record<string, { label: string; desc: string }> = {
  ch7_dugu_xue_page_read: { label: "The Page She Was Written On", desc: "You showed Dugu Xue the Script's page, and she pointed her sword at the sky." },
  duan_lie_harvested: { label: "Duan Lie: Harvested", desc: "You took back the war-god's borrowed battles, and left him mortal and alive." },
};
