// The epilogue's “Your cabinet” block (components/journal/FateLedger.tsx): one line per filled office naming its
// holder, chosen by a ruling of yours (a flag) or by the path most of your rulings took; then the Empress's Court if
// she decided three cases or more, and the Righteous Alliance by its final pressure. {holder} and {empress} are names;
// lines never assume the holder's gender.
import type { Companion, GameState } from "../../types/game";
import type { AudienceRuling, OfficeId } from "../../types/throne";
import { OFFICES } from "./offices";
import { PETITIONS } from "./petitions";
import { getPressure, getThrone, holderOf } from "../../game/throneBonus";

type Path = NonNullable<AudienceRuling["path"]>;
interface CabinetLine {
  /** The line fits when this flag is set, or when most of your rulings took this path. */
  flag?: string;
  path?: Path;
  text: string;
}

/** By office: the first line that fits wins; the last has no condition. */
export const CABINET_LINES: Record<OfficeId, CabinetLine[]> = {
  chancellor: [
    { flag: "aud_b_charter_bought", text: "{holder} kept the Chancellery's ledgers for the rest of a long life, and the Jade Metropolis never forgot whose silver had bought its charter." },
    { path: "villain", text: "{holder} kept the Chancellery's ledgers until the debts owed to Cloudpeak outnumbered the stars, and called in each one with a bow." },
    { path: "right", text: "{holder} kept the Chancellery's ledgers so honestly that the provinces began sending their tax quarrels to Cloudpeak to be settled." },
    { path: "demon", text: "{holder} kept the Chancellery's ledgers in two inks: black for what was owed, red for who had been slow to pay. The red pages stayed short." },
    { text: "{holder} kept the Chancellery's ledgers until the treasury could have bought the Nine Provinces twice, and argued for buying them once." },
  ],
  justice: [
    { flag: "aud_amnesty_wardens", text: "{holder} sat in judgement at Cloudpeak for decades; the road wardens sworn in on your word still salute the Hall of Justice whenever they pass it." },
    { path: "right", text: "{holder} held the Ministry of Justice for decades and became the one judge in the Nine Provinces whom accused and accusers both asked for by name." },
    { path: "demon", text: "{holder} held the Ministry of Justice for decades. The gallows at the crossroads rotted from disuse, because nobody in the valley dared give it work." },
    { path: "villain", text: "{holder} held the Ministry of Justice for decades and wrote every sentence so that the condemned owed Cloudpeak something afterwards." },
    { text: "{holder} held the Ministry of Justice for decades, fair and plain, and the valley stopped locking its doors." },
  ],
  physician: [
    { path: "right", text: "{holder} kept the Grand Physician's seal and an open door; the queue outside the infirmary became a market of its own, where the sick traded gossip while they waited to be well." },
    { path: "demon", text: "{holder} kept the Grand Physician's seal and a locked cabinet of things nobody else was allowed to brew. Cloudpeak's enemies fell ill in interesting ways." },
    { text: "{holder} kept the Grand Physician's seal until the oldest elders could not remember a winter fever, and complained that they had nothing left to talk about." },
  ],
  spymaster: [
    { flag: "aud_forgespy_double", text: "{holder} kept Cloudpeak's shadows for the rest of a long life; the forge spy turned in the early years went on writing reports until he retired, never quite sure who read them." },
    { path: "villain", text: "{holder} kept Cloudpeak's shadows, and every court in the Nine Provinces learned to tell its secrets twice, so that one copy reached Cloudpeak politely." },
    { text: "{holder} kept Cloudpeak's shadows so well that the histories record no Spymaster at all, which is exactly how the office was meant to be held." },
  ],
  envoy: [
    { path: "right", text: "{holder} carried Cloudpeak's word to every sect hall in the Nine Provinces, and came home with more friends than the sect had seats." },
    { path: "demon", text: "{holder} carried Cloudpeak's word to every sect hall in the Nine Provinces. It was usually the same word, and the halls usually agreed with it." },
    { text: "{holder} carried Cloudpeak's word from hall to hall for decades, and never once had to repeat it." },
  ],
  marshal: [
    { path: "demon", text: "{holder} marched Cloudpeak's hosts to the edge of every map, and the maps were redrawn around them." },
    { path: "right", text: "{holder} marshalled Cloudpeak's hosts for decades and is remembered best for the battles that never needed fighting." },
    { text: "{holder} kept the hosts in step for decades, and on every campaign saw the soldiers fed before eating." },
  ],
  works: [
    { path: "villain", text: "{holder} rebuilt Cloudpeak with a hidden stair in every hall and a hidden door at the top of each, and only you ever knew them all." },
    { text: "{holder} rebuilt Cloudpeak beam by beam, until the ruined sect of your first days could only be found in paintings." },
  ],
  astrologer: [
    { path: "demon", text: "{holder} read the sky for Cloudpeak, and in later years the stars seemed to wait for the Astrologer's word before they moved." },
    { text: "{holder} read the sky from Cloudpeak's tallest tower until the stars ran out of warnings, and kept reading for the company." },
  ],
};

export const EMPRESS_COURT_LINE =
  "{empress} decided case after case from the second seat. The clerks bound those rulings in a red book of their own, “The Empress's Court”, and magistrates across the Nine Provinces still cite it.";

export const ALLIANCE_LINES = {
  high: "The Righteous Alliance kept an empty seat for Cloudpeak at every Conclave, and spent each one arguing about it. Its elders taught their disciples your name as a warning; the disciples learned it as a destination.",
  low: "The Righteous Alliance, which once climbed Cloudpeak's stair with warrants, came in later years with gifts, then with questions, and in the end with disciples.",
};

/** Cases the Empress decided before her Court earns a line. */
export const EMPRESS_COURT_MIN = 3;
/** Final pressure at or above which the Alliance is remembered as an enemy. */
export const ALLIANCE_HIGH = 50;

/** The path most of your rulings took (at least two), or undefined. */
export function rulingPath(state: Pick<GameState, "throne">): Path | undefined {
  const t = getThrone(state);
  const count: Record<Path, number> = { right: 0, demon: 0, villain: 0 };
  for (const [id, i] of Object.entries(t.rulings)) {
    const path = PETITIONS.find((p) => p.id === id)?.rulings[i]?.path;
    if (path) count[path] += 1;
  }
  const [best, n] = (Object.entries(count) as [Path, number][]).sort((a, b) => b[1] - a[1])[0];
  return n >= 2 ? best : undefined;
}

export interface CabinetRow {
  office?: OfficeId;
  c?: Companion;
  text: string;
}

/** The block's rows (empty when the throne was never used). */
export function cabinetEpilogue(state: GameState): CabinetRow[] {
  const t = getThrone(state);
  const path = rulingPath(state);
  const rows: CabinetRow[] = [];
  for (const o of OFFICES) {
    const c = holderOf(state, o.id);
    if (!c) continue;
    const line = CABINET_LINES[o.id].find((l) => (l.flag ? state.storyFlags.includes(l.flag) : l.path ? l.path === path : true));
    if (line) rows.push({ office: o.id, c, text: line.text.replace(/\{holder\}/g, c.name) });
  }
  const empressId = state.household?.principalId;
  const empress = empressId ? state.companions.find((c) => c.id === empressId) : undefined;
  if (empress && (t.deferred?.length ?? 0) >= EMPRESS_COURT_MIN) rows.push({ c: empress, text: EMPRESS_COURT_LINE.replace(/\{empress\}/g, empress.name) });
  if (t.heard.length > 0 || getPressure(state) > 0) rows.push({ text: getPressure(state) >= ALLIANCE_HIGH ? ALLIANCE_LINES.high : ALLIANCE_LINES.low });
  return rows;
}
