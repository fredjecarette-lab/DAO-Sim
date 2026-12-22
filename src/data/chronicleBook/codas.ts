// The story's codas (game/storyCodas.ts) as the book tells them: past tense, and only those that stay true after the
// scene (no “far below, the season”). The same reads as the scroll's: who sensed his age before the Tribunal, threads
// turned violet, the principal consort, the realm queens sworn to him, realms won. Woven in before the scene's last
// sentence, so the retelling still ends on its own closing line.
import type { Companion, GameState } from "../../types/game";
import { getHousehold } from "../../game/household";
import { domainStage, getDomainCourtByCompanion, stageAtLeast } from "../domains";

const NUMBERS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
const numberWord = (n: number) => NUMBERS[n] ?? String(n);
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const personal = (c: Pick<Companion, "name">) => c.name.split(" ").slice(-2).join(" ");
function joinNames(cs: Companion[]): string {
  const names = cs.map(personal);
  if (names.length <= 1) return names[0] ?? "";
  if (names.length <= 3) return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
  const more = names.length - 3;
  return `${names.slice(0, 3).join(", ")} and ${numberWord(more)} ${more === 1 ? "other" : "others"}`;
}

/** Ch.9 · the Tribunal: those who had sensed it, in the order the scroll names them. */
const SENSED: Record<string, string> = {
  yingxue: "Ying Xue, who had watched a dead emperor kneel to you under the glacier, unstrung her bow for the first night since Frostveil.",
  yaoling: "Yao Ling said “Old roots” to nobody in particular, enormously pleased with herself.",
  waner: "Ye Wan'er laughed once, under her breath: so those had been the great-grandfather's eyes.",
  meiying: "Mei Ying tilted her head at you, nine hundred years old and for once the younger one in the room, and found that she liked it.",
  yanming: "Yan Ming hummed three notes of her grandmother's grandmother's song about a fold and a burned mountain, and stopped.",
  chilian: "Chi Lian muttered that she had said so, in her own springs, on the night you met.",
  shuyao: "Shu Yao's lantern burned very steady, as if one old light inside it had just been told it might rest.",
  ruoxi: "Bai Ruoxi, who had stood behind Ying Xue in the tomb, only nodded, the way she did when a duel went exactly as she had feared.",
  linyue: "Lin Yue held your sleeve a little tighter, and did not ask anything at all.",
};

/** The book's coda for a scene, or "" when nothing the player built bears on it. */
export function chronicleCoda(beatId: string, state: GameState): string {
  const recruited = state.companions.filter((c) => c.recruited);
  const byId = new Map(recruited.map((c) => [c.id, c]));
  const principalId = getHousehold(state).principalId;
  const consort = principalId ? byId.get(principalId) : undefined;
  const violet = recruited.filter((c) => (state.unwritten?.[c.id]?.step ?? 0) >= 4);
  const queens = recruited.filter((c) => {
    if (!c.staysInDomain) return false;
    const court = getDomainCourtByCompanion(c.id);
    return !!court && stageAtLeast(domainStage(state, court.realmId), "sworn");
  });
  const realms = state.conqueredRealms?.length ?? 0;
  const out: string[] = [];
  if (beatId === "ch9_b6") {
    const sensed = Object.keys(SENSED).filter((id) => byId.has(id));
    if (sensed.length) out.push("Not all of them were surprised.", ...sensed.slice(0, 2).map((id) => SENSED[id]));
  } else if (beatId === "ch12_b4") {
    const one = violet.length === 1;
    if (violet.length)
      out.push(
        `${one ? "One thread did" : "Some threads did"} not so much as flicker. ${joinNames(violet)}, whose ${one ? "thread" : "threads"} already burned violet, watched the black slide off ${one ? "it" : "them"} like rain off lacquer.`,
      );
    if (consort && !violet.includes(consort))
      out.push(`${personal(consort)} had your sleeve before the black reached her, and cut her own thread one-handed so that she would not have to let go.`);
    const sworn = queens.filter((c) => !violet.includes(c));
    const oneQ = sworn.length === 1;
    if (sworn.length && out.length < 3)
      out.push(`${joinNames(sworn)}, who had sworn to you in ${oneQ ? "her own hall" : "their own halls"}, ${oneQ ? "cut hers" : "cut theirs"} like a ribbon at a festival, without once looking at the pen.`);
  } else if (beatId === "ch12_b6") {
    if (consort) out.push(`${personal(consort)} stood at your left hand, where she had stood since the day you wed; whatever you wrote, she meant to be in the next line.`);
    if (realms) {
      const one = realms === 1;
      const q = queens.length ? `, and the ${queens.length === 1 ? "queen" : "queens"} who ruled ${one ? "it" : "them"} in your name: ${joinNames(queens)}` : "";
      out.push(`Behind your court stood the banners of ${one ? "the realm" : `the ${numberWord(realms)} realms`} you had won${q}.`);
    }
    if (violet.length >= 2) out.push(`${capital(numberWord(violet.length))} of the threads in the room already burned violet: people who had chosen you before you ever held the pen.`);
  }
  return out.slice(0, 3).join(" ");
}

/** The retelling with its coda woven in just before its last sentence. */
export function withChronicleCoda(beatId: string, told: string, state: GameState): string {
  const coda = chronicleCoda(beatId, state);
  if (!coda) return told;
  let cut = -1;
  for (const m of told.matchAll(/[.!?…][”’]?\s+(?=[A-Z“‘*])/g)) cut = m.index! + m[0].length;
  return cut > 0 ? `${told.slice(0, cut)}${coda} ${told.slice(cut)}` : `${told} ${coda}`;
}
