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
        "Duan Lie remembers being a god. At seventeen the Script handed him the memories of a war-deity who died ten thousand battles ago, and since then every army he leads is larger on the morning after a victory. Now he has named the Sovereign of Cloudpeak a demon and marched into the Ashen Blade Wastes to unite its twelve mercenary banners against you. Through Fate Sight his thread is not gold but molten bronze, wrapped around a battlefield that does not exist yet. He has already written your defeat; he simply has not fought it.",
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
        "Yan Ming runs the last free forge in the Wastes, inside a volcano, and refuses to arm either side of a war she calls 'two boys shouting'. She changes her mind when you sketch, on the back of her own invoice, a blade that should not be possible, and ask how she would temper it. Her laugh is as loud as her bellows. “Finally, a customer with taste,” she says, and moves into your Artifact Forge the same week, bringing her own anvil and a great many opinions about your furnace.",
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
        "Between Duan Lie's legions and your border lies a single pass, and in it stands a single man: Tie Shan, the Iron Mountain, who has held one wall or another for thirty years against everyone. Yan Feiyan rides out to meet his old comrade, and the two grey veterans drink an entire night away in the snow. By morning Tie Shan has decided that a sect master who feeds soldiers before he recruits them is worth holding a pass for. Open your Mountain Gate to the Wastes.",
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
        "Dugu Xue is the only survivor of the Dugu clan's blood trial, where a hundred cousins fought until one remained, and the Script has written her as Duan Lie's sword-wife. She has other plans. She walks into your camp at midnight with her sword drawn and announces that she will follow no one she has not failed to kill. “He is strong,” she says of the war-god. “You are something else. I want to know what.” Her thread is red, but it is not tied to him; it is tied to her own blade.",
      objectiveLabel: "Open 36 acupoints",
      objectiveType: "acupoints",
      target: 36,
      more: 3,
      rewardInsight: 2,
      rewardStones: 2150,
      rewardPills: { flameCorePill: 1, meridianPill: 1 },
      choices: [
        {
          label: "[Immortal] Duel her without killing: show her a sword that protects",
          type: "right",
          r: 12,
          d: 0,
          fame: 14,
          setFlag: "dugu_xue_tempered",
          outcomeText:
            "You fight until dawn and never once strike to kill. She is furious, then curious, then, at sunrise, quiet. “Again tomorrow,” she says, which from her is a vow.",
        },
        {
          label: "[Heavenly Demon] Fight to the edge of death, hers and yours",
          type: "demon",
          r: 0,
          d: 14,
          infamy: 12,
          setFlag: "dugu_xue_blooded",
          outcomeText:
            "You both bleed and neither falls. When she finally lowers her sword she is laughing, delighted, as if she has found the only other person alive who speaks her language.",
        },
        {
          label: "[Fated Villain] Lose the first exchange, on purpose",
          type: "neutral",
          r: 6,
          d: 8,
          influence: 12,
          setFlag: "dugu_xue_intrigued",
          outcomeText:
            "You let her nick your sleeve, and bow. She sees the feint at once, and it fascinates her more than any victory could. She follows you to learn what else you are hiding.",
        },
      ],
    },
    {
      id: "ch7_b5",
      title: "The Field of Empty Banners",
      narrator:
        "The war-god's great battle comes on the day the Script appointed, on the plain it appointed, and Duan Lie leads twelve banners onto it in perfect order. Your army is not there. War-Queen Feng Ling, who conquered those twelve banners in the first place, has spent the week listening to Xie Wuyou explain exactly whose war this is, and when the horns sound, her mercenaries simply turn around and go home. The reincarnated god of war stands alone on a field of dropped flags, with ten thousand battles in his memory and no one to fight.",
      objectiveLabel: "Resolve 6 domains (Ashen Blade Wastes)",
      objectiveType: "conquered",
      targetId: "ashen_blade_wastes",
      target: 6,
      rewardInsight: 2,
      rewardStones: 2300,
      rewardResources: { dragon_scale: 8, demon_core: 8 },
      choices: [
        {
          label: "[Immortal] Release the war-god's fortune and send his soldiers home",
          type: "right",
          r: 14,
          d: 0,
          fame: 18,
          setFlag: "duan_lie_released",
          outcomeText:
            "The bronze thread uncoils, and ten thousand remembered battles finally rest. Duan Lie, a young man again, asks what people do when there is no war. You tell him to try farming.",
        },
        {
          label: "[Heavenly Demon] Harvest ten thousand battles of destiny",
          type: "demon",
          r: 0,
          d: 16,
          infamy: 16,
          setFlag: "duan_lie_harvested",
          outcomeText:
            "You draw the war-god's fortune into your soul, and for a moment every victory he ever won is yours to remember. He kneels, mortal and empty, while Feng Ling watches you with open hunger.",
        },
        {
          label: "[Fated Villain] Make the war-god your general",
          type: "neutral",
          r: 7,
          d: 8,
          influence: 16,
          setFlag: "duan_lie_exploited",
          outcomeText:
            "You offer him a war worth fighting: against the sky that used him. Duan Lie swears his sword to Cloudpeak, never quite noticing that you chose his battlefield before he did.",
        },
      ],
    },
    {
      id: "ch7_b6",
      title: "An Invitation in Black Lacquer",
      narrator:
        "Your soul transforms in the ash of the battlefield, and in the heat of it another memory surfaces: the young disciple with the torch, ten thousand years ago, had an old man's eyes. When you open your own, an envoy in white is kneeling at the edge of camp, holding a box of black lacquer. Inside is an invitation from Cardinal Yin of the Upper Tribunal, Patriarch Cang's enforcer, to attend a coronation in the Velvet Abyss. Feng Ling reads it over your shoulder and laughs. “Whose coronation?” The invitation does not say.",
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
