// A campaign stage fought out (owner, Dec 2026: “very fast to go through those stages and weird, not much feedback or
// fanfare, did not feel like a campaign”). The tactic you pick still shapes the throne duel; the stage itself is now a
// battle your banner fights from your Combat Level and your party, and it costs the squad health by how outmatched you
// are. The runner plays it back (CampaignRunnerPanel, CampaignSkirmish) before the march goes on.
import type { CampaignChoiceOutcome, CampaignSkirmish, GameState, RealmTarget } from "../types/game";

/** Squad health a stage costs: this much at the campaign's level, two less per level above it, more below. */
const BASE_LOSS = 12;
const LOSS_PER_LEVEL = 2;
const MIN_LOSS = 3;
const MAX_LOSS = 30;
/** Each companion marching with you takes a share of the blows. */
const PARTY_SHARE = 0.12;

const FOES: [string, string][] = [
  ["sentries", "the vanguard"],
  ["guards of the inner court", "the household troops"],
];

/** Fight a stage: what it costs, and the lines the runner reveals one by one. */
export function fightCampaignStage(
  state: Pick<GameState, "companions" | "partyIds" | "protagonist">,
  target: RealmTarget,
  stageIndex: number,
  choice: CampaignChoiceOutcome,
  combatLv: number,
  now = Date.now(),
  /** Her realm is yours already: the last of the foe's following, not his army (a patrol). */
  patrol = false
): CampaignSkirmish {
  const party = state.companions.filter((c) => c.recruited && state.partyIds.includes(c.id));
  const gap = combatLv - target.recommendedPower;
  const raw = (BASE_LOSS - gap * LOSS_PER_LEVEL) * (1 - Math.min(3, party.length) * PARTY_SHARE);
  const loss = Math.round(Math.max(MIN_LOSS, Math.min(MAX_LOSS, raw)));
  const [foes, line] = FOES[Math.min(1, stageIndex)];
  const first = party[0]?.name;
  const second = party[1]?.name;
  const lines = [
    patrol ? `The last of ${target.enemyName.replace(/^The /, "the ")}’s following bar the road.` : `${target.enemyName}’s ${foes} close ranks across the way.`,
    choice.resultText,
    first
      ? `${first} breaks ${line}${second ? ` while ${second} holds the flank` : ""}.`
      : `You cut through ${line} alone.`,
    gap >= 3 ? "They scatter before your banner." : gap >= 0 ? "They give ground, blow by blow." : "They make you pay for every step.",
  ];
  return { at: now, stageIndex, title: choice.label, loss, lines, rout: gap >= 3 };
}
