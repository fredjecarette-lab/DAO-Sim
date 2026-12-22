// Romance between two women of the court (Companion.interRomance): what a choice would do to it, so the UI can mark
// the choices that bring them closer (a heart) or part them (a broken heart). Mirrors the rules that apply them:
// pair stories in useCompanionActions (advance arc: spark/deepen/break) and courtyard scenes (deepen/break, only
// between the two partners).
import type { Companion, SectPulseChoice } from "../types/game";

export type RomanceShift = "closer" | "apart" | null;

const STAGE = { secret_crush: 0, courting: 1, bonded: 2 } as const;

/** 0 crush, 1 courting, 2 lovers. */
export const romanceStage = (status: keyof typeof STAGE) => STAGE[status];

/** A pair story choice's romance step (spark, deepen, break) between `a` and `b`: does it change anything? */
export function arcRomanceShift(a: Companion | undefined, b: Companion | undefined, kind?: "spark" | "deepen" | "break"): RomanceShift {
  if (!kind || !a || !b || a.gender !== "female" || b.gender !== "female") return null;
  const side = (self: Companion, other: Companion): RomanceShift => {
    const cur = self.interRomance;
    const withOther = cur?.partnerId === other.id;
    if (kind === "break") return withOther ? "apart" : null;
    if (kind === "spark") return cur ? null : "closer";
    if (cur && !withOther) return null;
    return !cur || cur.status !== "bonded" ? "closer" : null;
  };
  return side(a, b) ?? side(b, a);
}

/** A courtyard scene's choice between `a` and `b`: only partners' scenes deepen or break their romance. */
export function pulseRomanceShift(a: Companion | undefined, b: Companion | undefined, ch: SectPulseChoice): RomanceShift {
  if (!a || !b || a.gender !== "female" || b.gender !== "female") return null;
  const partners = a.interRomance?.partnerId === b.id || b.interRomance?.partnerId === a.id;
  if (!partners) return null;
  if (ch.breakInterRomance) return "apart";
  if (ch.deepenInterRomance && (a.interRomance?.status !== "bonded" || b.interRomance?.status !== "bonded")) return "closer";
  return null;
}
