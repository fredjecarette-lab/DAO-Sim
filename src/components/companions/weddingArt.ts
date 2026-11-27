// The paintings of a bride's four great moments: the proposal (for a realm sovereign, the pact), the wedding, the
// wedding night and the morning after. Gemini paints them as art/gemini/weddings/<id>_<stage>.webp (brief:
// scripts/weddings-brief.ts); until then each moment borrows the closest picture she already has.
import { artFor } from "../../data/artRegistry";
import { COMPANION_ART_SETS } from "../../data/companionIllustrations";

export type WeddingStage = "proposal" | "wedding" | "night" | "morning";

export function weddingArt(id: string, stage: WeddingStage, portrait?: string): string | undefined {
  const set = COMPANION_ART_SETS[id] ?? [];
  const painted = artFor("weddings", `${id}_${stage}`);
  if (painted) return painted;
  const lingerie = set.filter((u) => /lingerie/i.test(u)).at(-1);
  const m5 = artFor("milestones", `${id}_m5`);
  const m4 = artFor("milestones", `${id}_m4`);
  const fallback: Record<WeddingStage, (string | undefined)[]> = {
    proposal: [m4, set.at(-1)],
    wedding: [m5, set.at(-1)],
    night: [lingerie, m5],
    morning: [set.at(-2), lingerie, m5],
  };
  return fallback[stage].find(Boolean) ?? set.at(-1) ?? portrait;
}
